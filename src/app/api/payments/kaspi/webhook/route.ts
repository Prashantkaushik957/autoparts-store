import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('[KASPI WEBHOOK] Received:', body);

    const { orderId, status, signature } = body;

    // Validate signature in production...

    if (status === 'SUCCESS') {
      await (prisma as any).checkoutOrder.update({
        where: { id: orderId },
        data: { status: 'PAID' }
      });
    }

    return NextResponse.json({ status: 'OK' });
  } catch (error: any) {
    console.error('KASPI WEBHOOK ERROR:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 500 });
  }
}
