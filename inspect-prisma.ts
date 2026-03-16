import prisma from './src/lib/prisma.js';

async function main() {
  console.log('Prisma Models:', Object.keys(prisma).filter(k => !k.startsWith('$')));
  try {
    const products = await prisma.product.findMany({ take: 1 });
    console.log('Product model found. Sample:', products.length > 0 ? 'yes' : 'no');
  } catch (e) {
    console.log('Product model NOT found or error');
  }
  
  if ((prisma as any).order) {
    console.log('Order model FOUND');
  } else {
    console.log('Order model NOT FOUND');
  }
}

main();
