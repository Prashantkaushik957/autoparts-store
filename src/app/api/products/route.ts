import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sku = searchParams.get('sku');
    const make = searchParams.get('make');
    const model = searchParams.get('model');
    const year = searchParams.get('year');

    const products = await prisma.product.findMany({
      where: {
        ...(sku && { sku }),
        ...( (make || model || year) && {
          fitments: {
            some: {
              vehicle: {
                ...(make && { make }),
                ...(model && { model }),
                ...(year && {
                  startYear: { lte: parseInt(year) },
                  endYear: { gte: parseInt(year) },
                }),
              },
            },
          },
        }),
      },
    });

    return new NextResponse(JSON.stringify(products), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const product = await prisma.product.create({
      data: {
        sku: body.sku,
        name: body.name,
        description: body.description,
        price: body.price,
        stockLevel: body.stockLevel,
        imageUrls: body.imageUrls || [],
      },
    });
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
