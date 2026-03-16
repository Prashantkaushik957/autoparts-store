import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { companyName, bin, contactPerson, email, phone, documentUrl } = body;

    if (!companyName || !bin || !contactPerson || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const request = await (prisma as any).wholesaleRequest.create({
      data: {
        companyName,
        bin,
        contactPerson,
        email,
        phone,
        documentUrl,
        status: 'PENDING',
      }
    });

    return NextResponse.json({ success: true, requestId: request.id });

  } catch (error: any) {
    console.error('WHOLESALE REQUEST ERROR:', error);
    return NextResponse.json({ 
      error: 'Internal Server Error', 
      details: error.message 
    }, { status: 500 });
  }
}
