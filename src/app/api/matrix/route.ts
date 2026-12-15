import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const [meta, epiTypes, operations, incidents] = await Promise.all([
      prisma.documentMeta.findFirst(),
      prisma.epiType.findMany({ orderBy: { sortOrder: 'asc' } }),
      prisma.operation.findMany({
        orderBy: { sortOrder: 'asc' },
        include: {
          requirements: {
            include: { epiType: true },
          },
        },
      }),
      prisma.epiIncident.findMany({
        where: { status: 'PENDIENTE' },
        orderBy: { createdAt: 'desc' },
        include: { epiType: true },
        take: 30,
      }),
    ]);

    return NextResponse.json({ meta, epiTypes, operations, incidents });
  } catch (error) {
    console.error('Error cargando matriz:', error);
    return NextResponse.json({ error: 'Error conectando con Neon' }, { status: 500 });
  }
}
