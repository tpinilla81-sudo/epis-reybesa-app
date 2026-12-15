'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  CheckCircle2,
  RotateCcw,
  CheckSquare,
  Square,
  X,
  Wifi,
  WifiOff,
} from 'lucide-react';

type EpiSlug =
  | 'calzado'
  | 'guantes'
  | 'gafas'
  | 'careta'
  | 'casco'
  | 'mascarilla'
  | 'auditiva'
  | 'autoreflectante'
  | 'mandil'
  | 'arnes'
  | 'termica';

type EpiItem = {
  slug: EpiSlug;
  name: string;
  level: 'OBLIGATORIO' | 'RECOMENDABLE';
  detail?: string;
};

type OperationItem = {
  id: string;
  name: string;
  category: string;
  keywords: string;
  isBaseRule?: boolean;
  epis: EpiItem[];
};

const EPI_CATALOG: Record<EpiSlug, { name: string; order: number }> = {
  calzado: { name: 'Calzado Seguridad', order: 1 },
  guantes: { name: 'Guantes', order: 2 },
  gafas: { name: 'Gafas de Seguridad', order: 3 },
  careta: { name: 'Careta', order: 4 },
  casco: { name: 'Casco', order: 5 },
  mascarilla: { name: 'Mascarilla', order: 6 },
  auditiva: { name: 'Protección Auditiva', order: 7 },
  autoreflectante: { name: 'Ropa Autoreflectante', order: 8 },
  mandil: { name: 'Mandil / Chubasquero', order: 9 },
  arnes: { name: 'Arnés', order: 10 },
  termica: { name: 'Ropa Térmica', order: 11 },
};

const OPERATIONS_DATA: OperationItem[] = [
  {
    id: 'op-todas',
    name: 'Todas las Operaciones (Base)',
    category: 'General',
    keywords: 'base general siempre todas',
    isBaseRule: true,
    epis: [{ slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' }],
  },
  {
    id: 'op-puente-grua',
    name: 'Uso de Puente Grúa',
    category: 'Cargas y Elevación',
    keywords: 'grua puente polipasto elevacion',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'RECOMENDABLE', detail: 'G. Cabritilla' },
      { slug: 'casco', name: 'Casco', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'op-cargas-suspendidas',
    name: 'Cargas Suspendidas',
    category: 'Cargas y Elevación',
    keywords: 'eslingas cadenas izado carga suspendida',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'RECOMENDABLE', detail: 'G. Cabritilla' },
      { slug: 'casco', name: 'Casco', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'op-carretillas',
    name: 'Carretillas Elevadoras',
    category: 'Cargas y Elevación',
    keywords: 'toro carretilla linde transpale descarga',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      {
        slug: 'autoreflectante',
        name: 'Ropa Autoreflectante',
        level: 'RECOMENDABLE',
        detail: 'Obligatorio Carga-descarga',
      },
    ],
  },
  {
    id: 'op-baterias',
    name: 'Revisión / Manipulación Baterías',
    category: 'Electricidad y Químicos',
    keywords: 'bateria acido plomo agua destilada cargador',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Anti-Ácido' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'op-soldadura',
    name: 'Operaciones Soldadura',
    category: 'Corte y Calor',
    keywords: 'soldar electrodo hilo mig tig',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Soldar' },
      { slug: 'careta', name: 'Careta', level: 'OBLIGATORIO' },
      { slug: 'mandil', name: 'Mandil / Chubasquero', level: 'OBLIGATORIO', detail: 'Mandil' },
    ],
  },
  {
    id: 'op-altura',
    name: 'Trabajos en Altura (+2m)',
    category: 'Cargas y Elevación',
    keywords: 'altura escalera plataforma tijera mastil arnes',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'RECOMENDABLE', detail: 'Guantes Nitrilo' },
      { slug: 'casco', name: 'Casco', level: 'OBLIGATORIO', detail: 'Casco Barbuquejo' },
      { slug: 'autoreflectante', name: 'Ropa Autoreflectante', level: 'RECOMENDABLE' },
      { slug: 'arnes', name: 'Arnés', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'op-radial',
    name: 'Corte con Radial',
    category: 'Corte y Calor',
    keywords: 'radial amoladora disco corte desbaste',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'OBLIGATORIO' },
      { slug: 'mandil', name: 'Mandil / Chubasquero', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'op-soplete',
    name: 'Operaciones con Soplete',
    category: 'Corte y Calor',
    keywords: 'soplete oxicorte calentar llama',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Cabritilla' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO', detail: 'Anti-UVA' },
      { slug: 'mandil', name: 'Mandil / Chubasquero', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'op-soplado',
    name: 'Soplado de Máquinas',
    category: 'Limpieza y Acabados',
    keywords: 'soplar aire comprimido polvo limpieza',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP2' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'op-lavado',
    name: 'Lavado de Máquinas',
    category: 'Limpieza y Acabados',
    keywords: 'lavar karcher agua presion desengrasante',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO', detail: 'Botas de Agua' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'OBLIGATORIO' },
      {
        slug: 'mandil',
        name: 'Mandil / Chubasquero',
        level: 'RECOMENDABLE',
        detail: 'Chubasquero',
      },
    ],
  },
  {
    id: 'op-lijado',
    name: 'Lijado de Máquinas',
    category: 'Limpieza y Acabados',
    keywords: 'lijar lija lijadora polvo',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP3 Filtro' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'op-pintado-brocha',
    name: 'Pintado a Brocha',
    category: 'Limpieza y Acabados',
    keywords: 'pintar brocha retoque esmalte',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'RECOMENDABLE' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'op-pintado-pistola',
    name: 'Pintado con Pistola',
    category: 'Limpieza y Acabados',
    keywords: 'pintar pistola spray pulverizado',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP3 Filtro' },
    ],
  },
  {
    id: 'op-quimicos',
    name: 'Productos Químicos / Disolventes',
    category: 'Electricidad y Químicos',
    keywords: 'quimico disolvente limpiafrenos pictograma corrosivo',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP2' },
    ],
  },
  {
    id: 'op-silicona',
    name: 'Manejo Silicona / Pegamento',
    category: 'Electricidad y Químicos',
    keywords: 'silicona pegamento adhesivo sellador',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'op-mecamaq',
    name: 'Mecamaq / Taladro / Esmeril',
    category: 'Mecanizado y Herramientas',
    keywords: 'taladro broca esmeril mecamaq agujero viruta',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'careta', name: 'Careta', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'op-sierra-cinta',
    name: 'Uso Sierra Cinta',
    category: 'Mecanizado y Herramientas',
    keywords: 'sierra cinta cortar metal barra',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'op-camaras',
    name: 'Cámaras Congeladoras',
    category: 'Especiales y Gases',
    keywords: 'frio camara congelacion bajo cero',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Térmico' },
      { slug: 'termica', name: 'Ropa Térmica', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'op-cargas-manuales',
    name: 'Manipulación Manual de Cargas',
    category: 'Cargas y Elevación',
    keywords: 'peso levantar cajas repuestos manual',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guante Nylon' },
    ],
  },
  {
    id: 'op-bombonas',
    name: 'Bombonas CO2 / Acetileno',
    category: 'Especiales y Gases',
    keywords: 'bombona botella gas co2 acetileno argon oxigeno',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guante Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE', detail: 'FFP2' },
    ],
  },
  {
    id: 'op-martillo',
    name: 'Martillo / Golpes / Proyecciones',
    category: 'Mecanizado y Herramientas',
    keywords: 'martillo cincel botador golpear proyecciones',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guante Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'careta', name: 'Careta', level: 'RECOMENDABLE' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'RECOMENDABLE' },
    ],
  },
];

function EpiSymbol({ slug, size = 'w-14 h-14' }: { slug: EpiSlug; size?: string }) {
  switch (slug) {
    case 'calzado':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M14 40H50V46H14V40ZM17 40L21 24H31L36 33H47C49 33 50 35 50 40H17Z" fill="#ffffff" />
          <path d="M20 40H37V44H20V40Z" fill="#f59e0b" />
        </svg>
      );
    case 'guantes':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M19 34V20C19 18.5 22 18.5 22 20V30H24.5V16C24.5 14.3 27.5 14.3 27.5 16V30H30V17C30 15.4 33 15.4 33 17V30H35.5V20C35.5 18.5 38.5 18.5 38.5 20V32L43 27.5C44.4 26.2 46.5 28.2 45 29.8L39.5 40C38 43 35 44 31.5 44H24.5C21.2 44 19 41.5 19 37.5V34Z"
            fill="#ffffff"
          />
          <rect x="20" y="45" width="17" height="5" rx="1.5" fill="#f59e0b" />
        </svg>
      );
    case 'gafas':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M11 27H53" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <rect x="13" y="24" width="16" height="13" rx="4" fill="#38bdf8" fillOpacity="0.35" stroke="#ffffff" strokeWidth="2.8" />
          <rect x="35" y="24" width="16" height="13" rx="4" fill="#38bdf8" fillOpacity="0.35" stroke="#ffffff" strokeWidth="2.8" />
          <path d="M29 29H35" stroke="#f59e0b" strokeWidth="3" />
        </svg>
      );
    case 'careta':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M20 16C20 14 44 14 44 16V23H20V16Z" fill="#f59e0b" />
          <path d="M20 23H44V34C44 43 37.5 48 32 50C26.5 48 20 43 20 34V23Z" fill="#cbd5e1" fillOpacity="0.3" stroke="#ffffff" strokeWidth="2.6" />
          <rect x="26" y="29" width="12" height="6" rx="1.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
        </svg>
      );
    case 'casco':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M16 37C16 26 23 19 32 19C41 19 48 26 48 37H16Z" fill="#ffffff" />
          <path d="M30 19H34V37H30V19Z" fill="#f59e0b" />
          <rect x="12" y="37" width="40" height="5" rx="2" fill="#ffffff" />
        </svg>
      );
    case 'mascarilla':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M18 25C18 21 46 21 46 25L44 40C43.5 43.5 38.5 46 32 46C25.5 46 20.5 43.5 20 40L18 25Z" fill="#ffffff" />
          <circle cx="32" cy="35" r="5.5" fill="#f59e0b" />
        </svg>
      );
    case 'auditiva':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M18 34V29C18 21 24.2 15 32 15C39.8 15 46 21 46 29V34" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="14" y="28" width="8.5" height="16" rx="4" fill="#f59e0b" />
          <rect x="41.5" y="28" width="8.5" height="16" rx="4" fill="#f59e0b" />
        </svg>
      );
    case 'autoreflectante':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M23 17H41L51 24L46 32L41 29V47H23V29L18 32L13 24L23 17Z" fill="#facc15" />
          <path d="M23 35H41V40H23V35Z" fill="#ffffff" />
        </svg>
      );
    case 'mandil':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M24 15H40L38 24H26L24 15ZM21 24H43L46 49H18L21 24Z" fill="#38bdf8" />
          <path d="M20 39H44" stroke="#f59e0b" strokeWidth="3.5" />
        </svg>
      );
    case 'arnes':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M23 16L20 46M41 16L44 46" stroke="#ffffff" strokeWidth="3.5" />
          <path d="M18 37H46V43H18V37Z" fill="#f59e0b" />
          <circle cx="32" cy="23" r="4" fill="#f59e0b" />
        </svg>
      );
    case 'termica':
      return (
        <svg viewBox="0 0 64 64" className={size} fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <path d="M22 17H42L51 24L46 32L42 29V48H22V29L18 32L13 24L22 17Z" fill="#0284c7" stroke="#e0f2fe" strokeWidth="1.6" />
          <path d="M32 20V44M24 28L40 36M40 28L24 36" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function EpisAppClient() {
  const [selectedOpId, setSelectedOpId] = useState<string>('op-radial');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [checkedSlugs, setCheckedSlugs] = useState<string[]>([]);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    try {
      localStorage.setItem('epis_reybesa_mobile_v1', JSON.stringify(OPERATIONS_DATA));
    } catch {}
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const categories = useMemo(() => {
    const cats = ['Todas'];
    for (const op of OPERATIONS_DATA) {
      if (!op.isBaseRule && !cats.includes(op.category)) {
        cats.push(op.category);
      }
    }
    return cats;
  }, []);

  const filteredOps = useMemo(() => {
    const q = search.toLowerCase().trim();
    return OPERATIONS_DATA.filter((op) => {
      if (op.isBaseRule) return false;
      const catOk = selectedCategory === 'Todas' || op.category === selectedCategory;
      const textOk =
        !q ||
        op.name.toLowerCase().includes(q) ||
        op.keywords.toLowerCase().includes(q) ||
        op.epis.some((e) => (e.detail || '').toLowerCase().includes(q));
      return catOk && textOk;
    });
  }, [search, selectedCategory]);

  const currentOp = useMemo(() => {
    return OPERATIONS_DATA.find((o) => o.id === selectedOpId) || OPERATIONS_DATA[7];
  }, [selectedOpId]);

  const sortedEpis = useMemo(() => {
    return [...currentOp.epis].sort((a, b) => EPI_CATALOG[a.slug].order - EPI_CATALOG[b.slug].order);
  }, [currentOp]);

  const obligatorios = sortedEpis.filter((e) => e.level === 'OBLIGATORIO');
  const recomendables = sortedEpis.filter((e) => e.level === 'RECOMENDABLE');

  const toggleCheck = (slug: EpiSlug) => {
    setCheckedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleSelectOp = (id: string) => {
    setSelectedOpId(id);
    setCheckedSlugs([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-2xl mx-auto min-h-screen bg-slate-100 pb-12">
      {/* Cabecera móvil */}
      <header className="bg-slate-900 text-white px-4 py-3.5 sticky top-0 z-30 shadow-md flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-amber-400 font-bold">
            Reybesa · REG-004.03
          </p>
          <h1 className="text-base font-bold leading-tight">¿Qué EPI me pongo hoy?</h1>
        </div>
        <span
          className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-semibold ${
            isOnline ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
          }`}
        >
          {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          {isOnline ? 'Online' : 'Offline'}
        </span>
      </header>

      <main className="px-3.5 pt-3.5 space-y-4">
        {/* TARJETA PRINCIPAL DE SÍMBOLOS PARA LA OPERACIÓN ELEGIDA */}
        <section className="bg-white rounded-2xl shadow-sm border-2 border-slate-900 overflow-hidden">
          <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between gap-2">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold block">
                Operación seleccionada
              </span>
              <h2 className="text-lg font-extrabold leading-snug">{currentOp.name}</h2>
            </div>
            {checkedSlugs.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedSlugs([])}
                className="flex items-center gap-1 text-xs bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg text-slate-200 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Desmarcar
              </button>
            )}
          </div>

          <div className="p-3.5 space-y-4">
            {/* OBLIGATORIOS */}
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 mb-2.5">
                Póntelo — Obligatorio ({obligatorios.length})
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {obligatorios.map((epi) => {
                  const isChecked = checkedSlugs.includes(epi.slug);
                  return (
                    <button
                      type="button"
                      key={epi.slug}
                      onClick={() => toggleCheck(epi.slug)}
                      className={`p-3 rounded-2xl border-2 flex flex-col items-center text-center transition active:scale-[0.98] ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-500 opacity-75'
                          : 'bg-amber-50/70 border-amber-400 shadow-xs'
                      }`}
                    >
                      <div className="w-full flex justify-end mb-1">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Square className="w-5 h-5 text-amber-700" />
                        )}
                      </div>

                      <EpiSymbol slug={epi.slug} size="w-16 h-16" />

                      <span
                        className={`mt-2 font-extrabold text-sm text-slate-900 leading-tight ${
                          isChecked ? 'line-through' : ''
                        }`}
                      >
                        {epi.name}
                      </span>

                      {epi.detail && (
                        <span className="mt-1.5 inline-block bg-slate-900 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full">
                          {epi.detail}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RECOMENDABLES */}
            {recomendables.length > 0 && (
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 mb-2.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Recomendable ({recomendables.length})
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {recomendables.map((epi) => {
                    const isChecked = checkedSlugs.includes(epi.slug);
                    return (
                      <button
                        type="button"
                        key={epi.slug}
                        onClick={() => toggleCheck(epi.slug)}
                        className={`p-3 rounded-2xl border-2 flex flex-col items-center text-center transition active:scale-[0.98] ${
                          isChecked
                            ? 'bg-emerald-100/70 border-emerald-500 opacity-75'
                            : 'bg-emerald-50/50 border-emerald-300'
                        }`}
                      >
                        <div className="w-full flex justify-end mb-1">
                          {isChecked ? (
                            <CheckSquare className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <Square className="w-5 h-5 text-emerald-700" />
                          )}
                        </div>

                        <EpiSymbol slug={epi.slug} size="w-14 h-14" />

                        <span
                          className={`mt-2 font-bold text-sm text-slate-900 leading-tight ${
                            isChecked ? 'line-through' : ''
                          }`}
                        >
                          {epi.name}
                        </span>

                        {epi.detail && (
                          <span className="mt-1.5 inline-block bg-emerald-800 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                            {epi.detail}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SELECTOR RÁPIDO DE OPERACIÓN */}
        <section className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-sm space-y-3">
          <h3 className="font-bold text-slate-900 text-sm">
            Elige otra operación para ver sus símbolos:
          </h3>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar: radial, soldar, batería, altura, lavado..."
              className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-2.5 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-amber-400'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2">
            {filteredOps.map((op) => {
              const active = op.id === currentOp.id;
              return (
                <button
                  type="button"
                  key={op.id}
                  onClick={() => handleSelectOp(op.id)}
                  className={`p-3 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-amber-400'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm leading-snug">{op.name}</div>
                    <div className="flex items-center gap-1 mt-1.5 overflow-x-auto">
                      {op.epis.map((e) => (
                        <EpiSymbol key={e.slug} slug={e.slug} size="w-6 h-6" />
                      ))}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                      active ? 'bg-amber-400 text-slate-950' : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {active ? 'Viendo' : 'Ver'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
