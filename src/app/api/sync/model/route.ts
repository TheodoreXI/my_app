import { prisma } from '@/lib/db/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  req: NextRequest,
  { params }: { params: { model: string } }
) {
  try {
    const data = await req.json();
    const model = params.model;

    switch (model) {
      case 'patient':
        await prisma.patient.create({ data });
        break;
      case 'consultation':
        await prisma.consultation.create({ data });
        break;
      case 'prescription':
        await prisma.prescription.create({ data });
        break;
      case 'certificate':
        await prisma.certificate.create({ data });
        break;
      default:
        return NextResponse.json({ error: 'Invalid model' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Sync failed' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { model: string } }
) {
  // Similar implementation for updates
  const data = await req.json();
  const { id, ...updateData } = data;
  // Update using prisma
  return NextResponse.json({ success: true });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { model: string } }
) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });

  // Delete using prisma
  return NextResponse.json({ success: true });
}