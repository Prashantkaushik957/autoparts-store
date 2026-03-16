import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, address, paymentMethod, items, total } = body;

    // Validate inputs
    if (!name || !email || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Create the order with nested items using the CheckoutOrder model
    const order = await (prisma as any).checkoutOrder.create({
      data: {
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        deliveryAddress: address,
        paymentMethod,
        total: parseFloat(total),
        status: 'PENDING',
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: parseInt(item.quantity),
            price: parseFloat(item.price),
          })),
        },
      },
      include: {
        items: true,
      }
    });

    return NextResponse.json({ success: true, orderId: order.id });

  } catch (error: any) {
    console.error('CHECKOUT ERROR:', error);
    return NextResponse.json({ 
      error: 'Internal Server Error', 
      details: error.message 
    }, { status: 500 });
  }
}
