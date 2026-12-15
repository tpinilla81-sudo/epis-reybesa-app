import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { pin, operationId, epiTypeId, level, detail } = await request.json();

    if (pin !== (process.env.ADMIN_PIN || '1234')) {
      return NextResponse.json({ error: 'PIN incorrecto' }, { status: 401 });
    }

    if (!level || level === 'NINGUNO') {
      await prisma.operationEpi.deleteMany({
        where: { operationId, epiTypeId },
      });
      return NextResponse.json({ deleted: true });
    }

    const saved = await prisma.operationEpi.upsert({
      where: {
        operationId_epiTypeId: { operationId, epiTypeId },
      },
      update: {
        level,
        detail: detail?.trim() || null,
      },
      create: {
        operationId,
        epiTypeId,
        level,
        detail: detail?.trim() || null,
      },
    });

    return NextResponse.json(saved);
  } catch (error) {
    console.error('Error editando requisito:', error);
    return NextResponse.json({ error: 'Error guardando cambio' }, { status: 500 });
  }
}
