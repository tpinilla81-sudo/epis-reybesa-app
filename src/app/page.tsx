import { prisma } from '@/lib/prisma';
import EpisAppClient from '@/components/EpisAppClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let meta = null;
  let epiTypes: any[] = [];
  let operations: any[] = [];
  let incidents: any[] = [];

  try {
    [meta, epiTypes, operations, incidents] = await Promise.all([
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
  } catch (e) {
    console.error('Cargando sin conexión inicial a BD, usará caché cliente si existe:', e);
  }

  return (
    <EpisAppClient
      initialMeta={meta}
      initialEpiTypes={epiTypes}
      initialOperations={operations}
      initialIncidents={incidents}
    />
  );
}
