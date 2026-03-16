import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import 'dotenv/config';
import fs from 'fs';
import path from 'path';

console.log('DATABASE_URL Found:', !!process.env.DATABASE_URL);

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool as any);
const prisma = new PrismaClient({ adapter });

async function main() {
  const productsPath = path.join(process.cwd(), 'scripts', 'products.json');
  if (!fs.existsSync(productsPath)) {
    console.error('products.json not found. Run the scrape script first.');
    return;
  }

  const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));
  console.log(`Seeding ${productsData.length} products...`);

  const vehiclesMap = new Map();

  for (const product of productsData) {
    const createdProduct = await prisma.product.upsert({
      where: { sku: product.sku },
      update: {
        name: product.name,
        description: product.description,
        price: product.price,
        stockLevel: 10,
        imageUrls: product.image ? [product.image] : [],
      },
      create: {
        sku: product.sku,
        name: product.name,
        description: product.description,
        price: product.price,
        stockLevel: 10,
        imageUrls: product.image ? [product.image] : [],
      },
    });

    // Try to extract vehicle info from category (e.g., "Toyota Camry 2018-2023")
    const category = product.category || "";
    let vehicleData = null;

    if (category.includes("Toyota Camry")) {
      vehicleData = { make: "Toyota", model: "Camry", startYear: 2018, endYear: 2023 };
    } else if (category.includes("Highlander")) {
      vehicleData = { make: "Toyota", model: "Highlander", startYear: 2014, endYear: 2019 };
    } else if (category.includes("Hyundai Elantra")) {
      vehicleData = { make: "Hyundai", model: "Elantra", startYear: 2017, endYear: 2023 };
    }

    if (vehicleData) {
      const vehicleKey = `${vehicleData.make}-${vehicleData.model}-${vehicleData.startYear}`;
      let vehicle = vehiclesMap.get(vehicleKey);

      if (!vehicle) {
        vehicle = await prisma.vehicle.upsert({
          where: {
            id: vehicleKey, // Using a deterministic temporary ID for the map, upsert will handle real ID
          },
          // Note: Prisma schema uses @id @default(uuid()), so we can't easily upsert by data without unique constraint
          // Let's search first or use a better strategy
          update: {},
          create: vehicleData
        }).catch(async () => {
             // Better: find unique vehicle first
             return await prisma.vehicle.findFirst({
                 where: { make: vehicleData.make, model: vehicleData.model, startYear: vehicleData.startYear }
             }) || await prisma.vehicle.create({ data: vehicleData });
        });
        vehiclesMap.set(vehicleKey, vehicle);
      }

      // Link product to vehicle
      await prisma.fitment.upsert({
        where: {
          productId_vehicleId: {
            productId: createdProduct.id,
            vehicleId: vehicle.id,
          }
        },
        update: {},
        create: {
          productId: createdProduct.id,
          vehicleId: vehicle.id,
          notes: "Auto-linked from category"
        }
      });
    }
  }

  console.log('Seeding complete.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
