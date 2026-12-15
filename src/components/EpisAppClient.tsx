'use client';

import React, { useState } from 'react';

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

type EpiReq = {
  slug: EpiSlug;
  name: string;
  level: 'OBLIGATORIO' | 'RECOMENDABLE';
  detail?: string;
};

type Operativa = {
  id: string;
  name: string;
  epis: EpiReq[];
};

const OPERATIVAS: Operativa[] = [
  {
    id: 'todas',
    name: 'Todas las Operaciones (Norma Base)',
    epis: [{ slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' }],
  },
  {
    id: 'puente-grua',
    name: 'Uso de Puente Grúa',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'RECOMENDABLE', detail: 'G. Cabritilla' },
      { slug: 'casco', name: 'Casco', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'cargas-suspendidas',
    name: 'Cargas Suspendidas',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'RECOMENDABLE', detail: 'G. Cabritilla' },
      { slug: 'casco', name: 'Casco', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'carretillas',
    name: 'Carretillas Elevadoras',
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
    id: 'baterias',
    name: 'Revisión / Manipulación Baterías',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Anti-Ácido' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'soldadura',
    name: 'Operaciones Soldadura',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Soldar' },
      { slug: 'careta', name: 'Careta', level: 'OBLIGATORIO' },
      { slug: 'mandil', name: 'Mandil / Chubasquero', level: 'OBLIGATORIO', detail: 'Mandil' },
    ],
  },
  {
    id: 'altura',
    name: 'Trabajos en Altura (+2m)',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'RECOMENDABLE', detail: 'Guantes Nitrilo' },
      { slug: 'casco', name: 'Casco', level: 'OBLIGATORIO', detail: 'Casco Barbuquejo' },
      { slug: 'autoreflectante', name: 'Ropa Autoreflectante', level: 'RECOMENDABLE' },
      { slug: 'arnes', name: 'Arnés', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'radial',
    name: 'Operaciones de Corte con Radial',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'OBLIGATORIO' },
      { slug: 'mandil', name: 'Mandil / Chubasquero', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'soplete',
    name: 'Operaciones con Soplete',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Cabritilla' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO', detail: 'Anti-UVA' },
      { slug: 'mandil', name: 'Mandil / Chubasquero', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'soplado',
    name: 'Operaciones de Soplado de Máquinas',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP2' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'lavado',
    name: 'Operaciones de Lavado Máquinas',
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
    id: 'lijado',
    name: 'Operaciones de Lijado de Máquinas',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP3 Filtro' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'pintado-brocha',
    name: 'Pintado de máquinas a brocha',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'RECOMENDABLE' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'pintado-pistola',
    name: 'Pintado con Pistola',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP3 Filtro' },
    ],
  },
  {
    id: 'quimicos',
    name: 'Productos Químicos con Pictograma (Disolventes)',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP2' },
    ],
  },
  {
    id: 'silicona',
    name: 'Manejo Silicona-Pegamento',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'mecamaq',
    name: 'Operaciones con Mecamaq-Taladro-Esmeril',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'careta', name: 'Careta', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'sierra-cinta',
    name: 'Uso Sierra cinta',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'camaras',
    name: 'Trabajos en Cámaras Congeladoras',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Térmico' },
      { slug: 'termica', name: 'Ropa Térmica', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'cargas-manuales',
    name: 'Manipulación Manual de Cargas',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guante Nylon' },
    ],
  },
  {
    id: 'bombonas',
    name: 'Manejo Bombonas CO2-Acetileno',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guante Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE', detail: 'FFP2' },
    ],
  },
  {
    id: 'martillo',
    name: 'Martillo u otra herramienta con proyecciones',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guante Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'careta', name: 'Careta', level: 'RECOMENDABLE' },
      { slug: 'auditiva', name: 'Protección Auditiva', level: 'RECOMENDABLE' },
    ],
  },
];

function DibujoEpi({ slug }: { slug: EpiSlug }) {
  switch (slug) {
    case 'calzado':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M14 40H50V46H14V40ZM17 40L21 24H31L36 33H47C49 33 50 35 50 40H17Z" fill="#ffffff" />
          <path d="M20 40H37V44H20V40Z" fill="#f59e0b" />
        </svg>
      );
    case 'guantes':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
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
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M11 27H53" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <rect x="13" y="24" width="16" height="13" rx="4" fill="#38bdf8" fillOpacity="0.35" stroke="#ffffff" strokeWidth="2.8" />
          <rect x="35" y="24" width="16" height="13" rx="4" fill="#38bdf8" fillOpacity="0.35" stroke="#ffffff" strokeWidth="2.8" />
          <path d="M29 29H35" stroke="#f59e0b" strokeWidth="3" />
        </svg>
      );
    case 'careta':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M20 16C20 14 44 14 44 16V23H20V16Z" fill="#f59e0b" />
          <path d="M20 23H44V34C44 43 37.5 48 32 50C26.5 48 20 43 20 34V23Z" fill="#cbd5e1" fillOpacity="0.3" stroke="#ffffff" strokeWidth="2.6" />
          <rect x="26" y="29" width="12" height="6" rx="1.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
        </svg>
      );
    case 'casco':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M16 37C16 26 23 19 32 19C41 19 48 26 48 37H16Z" fill="#ffffff" />
          <path d="M30 19H34V37H30V19Z" fill="#f59e0b" />
          <rect x="12" y="37" width="40" height="5" rx="2" fill="#ffffff" />
        </svg>
      );
    case 'mascarilla':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M18 25C18 21 46 21 46 25L44 40C43.5 43.5 38.5 46 32 46C25.5 46 20.5 43.5 20 40L18 25Z" fill="#ffffff" />
          <circle cx="32" cy="35" r="5.5" fill="#f59e0b" />
        </svg>
      );
    case 'auditiva':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M18 34V29C18 21 24.2 15 32 15C39.8 15 46 21 46 29V34" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="14" y="28" width="8.5" height="16" rx="4" fill="#f59e0b" />
          <rect x="41.5" y="28" width="8.5" height="16" rx="4" fill="#f59e0b" />
        </svg>
      );
    case 'autoreflectante':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M23 17H41L51 24L46 32L41 29V47H23V29L18 32L13 24L23 17Z" fill="#facc15" />
          <path d="M23 35H41V40H23V35Z" fill="#ffffff" />
        </svg>
      );
    case 'mandil':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M24 15H40L38 24H26L24 15ZM21 24H43L46 49H18L21 24Z" fill="#38bdf8" />
          <path d="M20 39H44" stroke="#f59e0b" strokeWidth="3.5" />
        </svg>
      );
    case 'arnes':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M23 16L20 46M41 16L44 46" stroke="#ffffff" strokeWidth="3.5" />
          <path d="M18 37H46V43H18V37Z" fill="#f59e0b" />
          <circle cx="32" cy="23" r="4" fill="#f59e0b" />
        </svg>
      );
    case 'termica':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <path d="M22 17H42L51 24L46 32L42 29V48H22V29L18 32L13 24L22 17Z" fill="#0284c7" stroke="#e0f2fe" strokeWidth="1.6" />
          <path d="M32 20V44M24 28L40 36M40 28L24 36" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function EpisAppClient() {
  const [selectedId, setSelectedId] = useState<string>('radial');

  const operativa = OPERATIVAS.find((o) => o.id === selectedId) || OPERATIVAS[0];
  const obligatorios = operativa.epis.filter((e) => e.level === 'OBLIGATORIO');
  const recomendables = operativa.epis.filter((e) => e.level === 'RECOMENDABLE');

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-md mx-auto space-y-4">
        {/* 1. ELEGIR OPERATIVA */}
        <div className="bg-slate-900 text-white p-4 rounded-2xl shadow">
          <label
            htmlFor="operativa-select"
            className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-2"
          >
            Elige la operativa
          </label>
          <select
            id="operativa-select"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full bg-white text-slate-900 font-bold text-base p-3 rounded-xl border-2 border-amber-400"
          >
            {OPERATIVAS.map((op) => (
              <option key={op.id} value={op.id}>
                {op.name}
              </option>
            ))}
          </select>
        </div>

        {/* 2. LO QUE TE TIENES QUE PONER */}
        <div className="bg-white rounded-2xl p-4 shadow border border-slate-200 space-y-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-red-700 mb-2">
              Obligatorio ponerse
            </div>
            <div className="grid grid-cols-2 gap-3">
              {obligatorios.map((epi) => (
                <div
                  key={epi.slug}
                  className="bg-amber-50 border-2 border-amber-400 rounded-2xl p-3 flex flex-col items-center text-center"
                >
                  <DibujoEpi slug={epi.slug} />
                  <span className="mt-2 font-extrabold text-sm text-slate-900 leading-tight">
                    {epi.name}
                  </span>
                  {epi.detail && (
                    <span className="mt-1 bg-slate-900 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full">
                      {epi.detail}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {recomendables.length > 0 && (
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-2">
                Recomendable
              </div>
              <div className="grid grid-cols-2 gap-3">
                {recomendables.map((epi) => (
                  <div
                    key={epi.slug}
                    className="bg-emerald-50 border border-emerald-400 rounded-2xl p-3 flex flex-col items-center text-center"
                  >
                    <DibujoEpi slug={epi.slug} />
                    <span className="mt-2 font-bold text-sm text-slate-900 leading-tight">
                      {epi.name}
                    </span>
                    {epi.detail && (
                      <span className="mt-1 bg-emerald-800 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {epi.detail}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
