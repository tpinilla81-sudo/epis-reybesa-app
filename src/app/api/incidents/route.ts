import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { mechanicName, vanOrZone, epiTypeId, reason } = body;

    if (!mechanicName || !epiTypeId || !reason) {
      return NextResponse.json({ error: 'Faltan campos obligatorios' }, { status: 400 });
    }

    const incident = await prisma.epiIncident.create({
      data: {
        mechanicName,
        vanOrZone: vanOrZone || '',
        epiTypeId,
        reason,
      },
      include: { epiType: true },
    });

    return NextResponse.json(incident);
  } catch (error) {
    console.error('Error creando incidencia:', error);
    return NextResponse.json({ error: 'No se pudo guardar el aviso' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, pin } = await request.json();
    if (pin !== (process.env.ADMIN_PIN || '1234')) {
      return NextResponse.json({ error: 'PIN incorrecto' }, { status: 401 });
    }

    const updated = await prisma.epiIncident.update({
      where: { id },
      data: { status: 'RESUELTO' },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Error actualizando incidencia' }, { status: 500 });
  }
}
