import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('[FREEDOM WEBHOOK] Received:', body);

    const { pg_order_id, pg_result } = body;

    if (pg_result === '1') {
      await (prisma as any).checkoutOrder.update({
        where: { id: pg_order_id },
        data: { status: 'PAID' }
      });
    }

    return NextResponse.json({ status: 'OK' });
  } catch (error: any) {
    console.error('FREEDOM WEBHOOK ERROR:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 500 });
  }
}
