import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { orderId, amount, currency = 'KZT' } = await req.json();

    if (!orderId || !amount) {
      return NextResponse.json({ error: 'Missing orderId or amount' }, { status: 400 });
    }

    // SCAPPING: Here you would call Freedom Pay (Paybox) API to get a payment link
    const paymentUrl = `https://freedompay.kz/payment/mock-session-${orderId}`;

    console.log(`[FREEDOM] Payment initiated for Order ${orderId}: ${amount} ${currency}`);

    return NextResponse.json({ success: true, paymentUrl });
  } catch (error: any) {
    console.error('FREEDOM INITIATION ERROR:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
