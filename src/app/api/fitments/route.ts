import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');
    const vehicleId = searchParams.get('vehicleId');

    const fitments = await prisma.fitment.findMany({
      where: {
        ...(productId && { productId }),
        ...(vehicleId && { vehicleId }),
      },
      include: {
        product: !!vehicleId, // include product details if we're searching by vehicle
        vehicle: !!productId, // include vehicle details if we're searching by product
      },
    });

    return new NextResponse(JSON.stringify(fitments), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    });
  } catch (error) {
    console.error('Error fetching fitments:', error);
    return NextResponse.json({ error: 'Failed to fetch fitments' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fitment = await prisma.fitment.create({
      data: {
        productId: body.productId,
        vehicleId: body.vehicleId,
        notes: body.notes,
      },
    });
    return NextResponse.json(fitment, { status: 201 });
  } catch (error) {
    console.error('Error creating fitment:', error);
    return NextResponse.json({ error: 'Failed to create fitment' }, { status: 500 });
  }
}
