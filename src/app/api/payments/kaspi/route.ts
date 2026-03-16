import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { orderId, amount } = await req.json();

    if (!orderId || !amount) {
      return NextResponse.json({ error: 'Missing orderId or amount' }, { status: 400 });
    }

    // SCAPPING: Here you would call Kaspi Pay API to get a payment link
    // For now, we mock a redirect URL
    const paymentUrl = `https://kaspi.kz/pay/mock-session-${orderId}`;

    // Log the initiation
    console.log(`[KASPI] Payment initiated for Order ${orderId}: ${amount} KZT`);

    return NextResponse.json({ success: true, paymentUrl });
  } catch (error: any) {
    console.error('KASPI INITIATION ERROR:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
