import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pin = searchParams.get('pin');

    if (pin !== (process.env.ADMIN_PIN || '1234')) {
      return NextResponse.json({ error: 'PIN no válido' }, { status: 401 });
    }

    await prisma.documentMeta.upsert({
      where: { code: 'REG-004.03' },
      update: {},
      create: {
        id: 'doc-reg-004-03',
        code: 'REG-004.03',
        author: 'J.L.AZANZA',
        docDate: '03/03/2022',
        company: 'Reybesa',
      },
    });

    const epiTypesData = [
      { id: 'epi-calzado', slug: 'calzado', name: 'Calzado Seguridad', icon: 'Footprints', sortOrder: 1 },
      { id: 'epi-guantes', slug: 'guantes', name: 'Guantes', icon: 'Hand', sortOrder: 2 },
      { id: 'epi-gafas', slug: 'gafas', name: 'Gafas de Seguridad', icon: 'Glasses', sortOrder: 3 },
      { id: 'epi-careta', slug: 'careta', name: 'Careta', icon: 'Shield', sortOrder: 4 },
      { id: 'epi-casco', slug: 'casco', name: 'Casco', icon: 'HardHat', sortOrder: 5 },
      { id: 'epi-mascarilla', slug: 'mascarilla', name: 'Mascarilla', icon: 'Wind', sortOrder: 6 },
      { id: 'epi-auditiva', slug: 'auditiva', name: 'Protección Auditiva', icon: 'Ear', sortOrder: 7 },
      { id: 'epi-autoreflectante', slug: 'autoreflectante', name: 'Ropa Autoreflectante', icon: 'Shirt', sortOrder: 8 },
      { id: 'epi-mandil', slug: 'mandil', name: 'Mandil / Chubasquero', icon: 'Umbrella', sortOrder: 9 },
      { id: 'epi-arnes', slug: 'arnes', name: 'Arnés', icon: 'Anchor', sortOrder: 10 },
      { id: 'epi-termica', slug: 'termica', name: 'Ropa Térmica', icon: 'Snowflake', sortOrder: 11 },
    ];

    const epiMap: Record<string, string> = {};
    for (const epi of epiTypesData) {
      const record = await prisma.epiType.upsert({
        where: { slug: epi.slug },
        update: { name: epi.name, icon: epi.icon, sortOrder: epi.sortOrder },
        create: epi,
      });
      epiMap[epi.slug] = record.id;
    }

    type ReqInput = { epi: string; level: 'OBLIGATORIO' | 'RECOMENDABLE'; detail?: string };
    type OpInput = {
      id: string;
      slug: string;
      name: string;
      category: string;
      keywords: string;
      isBaseRule?: boolean;
      sortOrder: number;
      reqs: ReqInput[];
    };

    const operationsData: OpInput[] = [
      {
        id: 'op-todas',
        slug: 'todas-operaciones',
        name: 'Todas las Operaciones (Norma Base)',
        category: 'General',
        keywords: 'base general siempre todas',
        isBaseRule: true,
        sortOrder: 0,
        reqs: [{ epi: 'calzado', level: 'OBLIGATORIO' }],
      },
      {
        id: 'op-puente-grua',
        slug: 'puente-grua',
        name: 'Uso de Puente Grúa',
        category: 'Cargas y Elevación',
        keywords: 'grua puente polipasto elevacion',
        sortOrder: 1,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'RECOMENDABLE', detail: 'G. Cabritilla' },
          { epi: 'casco', level: 'RECOMENDABLE' },
        ],
      },
      {
        id: 'op-cargas-suspendidas',
        slug: 'cargas-suspendidas',
        name: 'Cargas Suspendidas',
        category: 'Cargas y Elevación',
        keywords: 'eslingas cadenas izado carga suspendida',
        sortOrder: 2,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'RECOMENDABLE', detail: 'G. Cabritilla' },
          { epi: 'casco', level: 'OBLIGATORIO' },
        ],
      },
      {
        id: 'op-carretillas',
        slug: 'carretillas-elevadoras',
        name: 'Carretillas Elevadoras',
        category: 'Cargas y Elevación',
        keywords: 'toro carretilla linde transpale descarga',
        sortOrder: 3,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'autoreflectante', level: 'RECOMENDABLE', detail: 'Obligatorio Carga-descarga' },
        ],
      },
      {
        id: 'op-baterias',
        slug: 'baterias',
        name: 'Revisión / Manipulación Baterías',
        category: 'Electricidad y Químicos',
        keywords: 'bateria acido plomo agua destilada cargador',
        sortOrder: 4,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'G. Anti-Ácido' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
        ],
      },
      {
        id: 'op-soldadura',
        slug: 'soldadura',
        name: 'Operaciones Soldadura',
        category: 'Corte y Calor',
        keywords: 'soldar electrodo hilo mig tig',
        sortOrder: 5,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Soldar' },
          { epi: 'careta', level: 'OBLIGATORIO' },
          { epi: 'mandil', level: 'OBLIGATORIO', detail: 'Mandil' },
        ],
      },
      {
        id: 'op-altura',
        slug: 'trabajos-altura',
        name: 'Trabajos en Altura (+2 metros)',
        category: 'Cargas y Elevación',
        keywords: 'altura escalera plataforma tijera mastil arnes',
        sortOrder: 6,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'RECOMENDABLE', detail: 'Guantes Nitrilo' },
          { epi: 'casco', level: 'OBLIGATORIO', detail: 'Casco Barbuquejo' },
          { epi: 'autoreflectante', level: 'RECOMENDABLE' },
          { epi: 'arnes', level: 'OBLIGATORIO' },
        ],
      },
      {
        id: 'op-radial',
        slug: 'corte-radial',
        name: 'Operaciones de Corte con Radial',
        category: 'Corte y Calor',
        keywords: 'radial amoladora disco corte desbaste',
        sortOrder: 7,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'auditiva', level: 'OBLIGATORIO' },
          { epi: 'mandil', level: 'RECOMENDABLE' },
        ],
      },
      {
        id: 'op-soplete',
        slug: 'soplete',
        name: 'Operaciones con Soplete',
        category: 'Corte y Calor',
        keywords: 'soplete oxicorte calentar llama',
        sortOrder: 8,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'G. Cabritilla' },
          { epi: 'gafas', level: 'OBLIGATORIO', detail: 'Anti-UVA' },
          { epi: 'mandil', level: 'RECOMENDABLE' },
        ],
      },
      {
        id: 'op-soplado',
        slug: 'soplado-maquinas',
        name: 'Operaciones de Soplado de Máquinas',
        category: 'Limpieza y Acabados',
        keywords: 'soplar aire comprimido polvo limpieza',
        sortOrder: 9,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'mascarilla', level: 'OBLIGATORIO', detail: 'FFP2' },
          { epi: 'auditiva', level: 'OBLIGATORIO' },
        ],
      },
      {
        id: 'op-lavado',
        slug: 'lavado-maquinas',
        name: 'Operaciones de Lavado Máquinas',
        category: 'Limpieza y Acabados',
        keywords: 'lavar karcher agua presion desengrasante',
        sortOrder: 10,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO', detail: 'Botas de Agua' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'mascarilla', level: 'RECOMENDABLE' },
          { epi: 'auditiva', level: 'OBLIGATORIO' },
          { epi: 'mandil', level: 'RECOMENDABLE', detail: 'Chubasquero' },
        ],
      },
      {
        id: 'op-lijado',
        slug: 'lijado-maquinas',
        name: 'Operaciones de Lijado de Máquinas',
        category: 'Limpieza y Acabados',
        keywords: 'lijar lija lijadora polvo',
        sortOrder: 11,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'mascarilla', level: 'OBLIGATORIO', detail: 'FFP3 Filtro' },
          { epi: 'auditiva', level: 'OBLIGATORIO' },
        ],
      },
      {
        id: 'op-pintado-brocha',
        slug: 'pintado-brocha',
        name: 'Pintado de máquinas a brocha',
        category: 'Limpieza y Acabados',
        keywords: 'pintar brocha retoque esmalte',
        sortOrder: 12,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
          { epi: 'gafas', level: 'RECOMENDABLE' },
          { epi: 'mascarilla', level: 'RECOMENDABLE' },
        ],
      },
      {
        id: 'op-pintado-pistola',
        slug: 'pintado-pistola',
        name: 'Pintado con Pistola',
        category: 'Limpieza y Acabados',
        keywords: 'pintar pistola spray pulverizado',
        sortOrder: 13,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'mascarilla', level: 'OBLIGATORIO', detail: 'FFP3 Filtro' },
        ],
      },
      {
        id: 'op-quimicos',
        slug: 'productos-quimicos',
        name: 'Productos Químicos con Pictograma (Disolventes)',
        category: 'Electricidad y Químicos',
        keywords: 'quimico disolvente limpiafrenos pictograma corrosivo',
        sortOrder: 14,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'mascarilla', level: 'OBLIGATORIO', detail: 'FFP2' },
        ],
      },
      {
        id: 'op-silicona',
        slug: 'silicona-pegamento',
        name: 'Manejo Silicona-Pegamento',
        category: 'Electricidad y Químicos',
        keywords: 'silicona pegamento adhesivo sellador',
        sortOrder: 15,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'mascarilla', level: 'RECOMENDABLE' },
        ],
      },
      {
        id: 'op-mecamaq',
        slug: 'mecamaq-taladro-esmeril',
        name: 'Operaciones con Mecamaq-Taladro-Esmeril',
        category: 'Mecanizado y Herramientas',
        keywords: 'taladro broca esmeril mecamaq agujero viruta',
        sortOrder: 16,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'careta', level: 'RECOMENDABLE' },
        ],
      },
      {
        id: 'op-sierra-cinta',
        slug: 'sierra-cinta',
        name: 'Uso Sierra cinta',
        category: 'Mecanizado y Herramientas',
        keywords: 'sierra cinta cortar metal barra',
        sortOrder: 17,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'auditiva', level: 'RECOMENDABLE' },
        ],
      },
      {
        id: 'op-camaras',
        slug: 'camaras-congeladoras',
        name: 'Trabajos en Cámaras Congeladoras',
        category: 'Especiales y Gases',
        keywords: 'frio camara congelacion bajo cero',
        sortOrder: 18,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'G. Térmico' },
          { epi: 'termica', level: 'OBLIGATORIO' },
        ],
      },
      {
        id: 'op-cargas-manuales',
        slug: 'manipulacion-manual-cargas',
        name: 'Manipulación Manual de Cargas',
        category: 'Cargas y Elevación',
        keywords: 'peso levantar cajas repuestos manual',
        sortOrder: 19,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guante Nylon' },
        ],
      },
      {
        id: 'op-bombonas',
        slug: 'bombonas-co2-acetileno',
        name: 'Manejo Bombonas CO2-Acetileno',
        category: 'Especiales y Gases',
        keywords: 'bombona botella gas co2 acetileno argon oxigeno',
        sortOrder: 20,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guante Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'mascarilla', level: 'RECOMENDABLE', detail: 'FFP2' },
        ],
      },
      {
        id: 'op-martillo',
        slug: 'martillo-proyecciones',
        name: 'Operaciones con Martillo u otra herramienta con riesgo de proyecciones',
        category: 'Mecanizado y Herramientas',
        keywords: 'martillo cincel botador golpear proyecciones',
        sortOrder: 21,
        reqs: [
          { epi: 'calzado', level: 'OBLIGATORIO' },
          { epi: 'guantes', level: 'OBLIGATORIO', detail: 'Guante Nitrilo' },
          { epi: 'gafas', level: 'OBLIGATORIO' },
          { epi: 'careta', level: 'RECOMENDABLE' },
          { epi: 'auditiva', level: 'RECOMENDABLE' },
        ],
      },
    ];

    for (const op of operationsData) {
      const { reqs, ...opFields } = op;
      const createdOp = await prisma.operation.upsert({
        where: { slug: op.slug },
        update: {
          name: opFields.name,
          category: opFields.category,
          keywords: opFields.keywords,
          isBaseRule: !!opFields.isBaseRule,
          sortOrder: opFields.sortOrder,
        },
        create: {
          ...opFields,
          isBaseRule: !!opFields.isBaseRule,
        },
      });

      await prisma.operationEpi.deleteMany({ where: { operationId: createdOp.id } });

      for (let i = 0; i < reqs.length; i++) {
        const r = reqs[i];
        await prisma.operationEpi.create({
          data: {
            id: `${createdOp.id}-${r.epi}-${i}`,
            operationId: createdOp.id,
            epiTypeId: epiMap[r.epi],
            level: r.level,
            detail: r.detail || null,
          },
        });
      }
    }

    return NextResponse.json({
      ok: true,
      message: 'Matriz REG-004.03 cargada en Neon correctamente.',
      operationsCount: operationsData.length,
    });
  } catch (error: any) {
    console.error('Error en seed web:', error);
    return NextResponse.json({ error: error.message || 'Error cargando datos' }, { status: 500 });
  }
}
