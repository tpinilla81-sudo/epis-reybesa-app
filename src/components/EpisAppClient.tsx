'use client';

import React, { useEffect, useState } from 'react';

type EpiReq = {
  slug: string;
  name: string;
  level: 'OBLIGATORIO' | 'RECOMENDABLE';
  detail?: string;
};

type Operativa = {
  id: string;
  name: string;
  epis: EpiReq[];
};

type SimboloCatalogo = {
  slug: string;
  name: string;
  customImageUrl?: string;
};

interface EpisAppClientProps {
  initialMeta?: unknown;
  initialEpiTypes?: unknown;
  initialOperations?: unknown;
  initialIncidents?: unknown;
}

const CLAVE_ACTUALIZAR = '1234';

const SIMBOLOS_INICIALES: SimboloCatalogo[] = [
  { slug: 'calzado', name: 'Calzado Seguridad' },
  { slug: 'guantes', name: 'Guantes' },
  { slug: 'gafas', name: 'Gafas de Seguridad' },
  { slug: 'careta', name: 'Careta' },
  { slug: 'casco', name: 'Casco' },
  { slug: 'mascarilla', name: 'Mascarilla' },
  { slug: 'auditiva', name: 'Proteccion Auditiva' },
  { slug: 'autoreflectante', name: 'Ropa Autoreflectante' },
  { slug: 'mandil', name: 'Mandil / Chubasquero' },
  { slug: 'arnes', name: 'Arnes' },
  { slug: 'termica', name: 'Ropa Termica' },
];

const OPERATIVAS_INICIALES: Operativa[] = [
  {
    id: 'todas',
    name: 'Todas las Operaciones (Norma Base)',
    epis: [{ slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' }],
  },
  {
    id: 'puente-grua',
    name: 'Uso de Puente Grua',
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
    name: 'Revision / Manipulacion Baterias',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Anti-Acido' },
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
      { slug: 'arnes', name: 'Arnes', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'radial',
    name: 'Operaciones de Corte con Radial',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Anti-Corte' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'auditiva', name: 'Proteccion Auditiva', level: 'OBLIGATORIO' },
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
    name: 'Operaciones de Soplado de Maquinas',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP2' },
      { slug: 'auditiva', name: 'Proteccion Auditiva', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'lavado',
    name: 'Operaciones de Lavado Maquinas',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO', detail: 'Botas de Agua' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'RECOMENDABLE' },
      { slug: 'auditiva', name: 'Proteccion Auditiva', level: 'OBLIGATORIO' },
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
    name: 'Operaciones de Lijado de Maquinas',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'Guantes Nitrilo' },
      { slug: 'gafas', name: 'Gafas de Seguridad', level: 'OBLIGATORIO' },
      { slug: 'mascarilla', name: 'Mascarilla', level: 'OBLIGATORIO', detail: 'FFP3 Filtro' },
      { slug: 'auditiva', name: 'Proteccion Auditiva', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'pintado-brocha',
    name: 'Pintado de maquinas a brocha',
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
    name: 'Productos Quimicos con Pictograma (Disolventes)',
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
      { slug: 'auditiva', name: 'Proteccion Auditiva', level: 'RECOMENDABLE' },
    ],
  },
  {
    id: 'camaras',
    name: 'Trabajos en Camaras Congeladoras',
    epis: [
      { slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' },
      { slug: 'guantes', name: 'Guantes', level: 'OBLIGATORIO', detail: 'G. Termico' },
      { slug: 'termica', name: 'Ropa Termica', level: 'OBLIGATORIO' },
    ],
  },
  {
    id: 'cargas-manuales',
    name: 'Manipulacion Manual de Cargas',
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
      { slug: 'auditiva', name: 'Proteccion Auditiva', level: 'RECOMENDABLE' },
    ],
  },
];

const STORAGE_OPS_KEY = 'reybesa_epis_ops_v8';
const STORAGE_SIMBOLOS_KEY = 'reybesa_epis_simbolos_v8';

function LogoReybesa() {
  const [logoSrc, setLogoSrc] = useState<string>('/logo-reybesa.png');

  return (
    <div className="flex flex-col gap-1 select-none">
      <div className="bg-white px-2.5 py-1 rounded-md inline-flex items-center w-fit shadow-xs">
        <img
          src={logoSrc}
          alt="Linde Material Handling · reybesa"
          onError={() => {
            if (logoSrc !== '/logo-reybesa.jpg') {
              setLogoSrc('/logo-reybesa.jpg');
            }
          }}
          className="h-9 w-auto object-contain block"
        />
      </div>
      <span className="font-sans text-[11px] font-extrabold tracking-wider text-white uppercase leading-tight">
        DEPARTAMENTO DE SEGURIDAD Y SALUD
      </span>
    </div>
  );
}

function DibujoEpi({ slug, customImageUrl }: { slug: string; customImageUrl?: string }) {
  if (customImageUrl) {
    return (
      <img
        src={customImageUrl}
        alt={slug}
        className="w-16 h-16 rounded-full object-cover border-2 border-red-600 bg-zinc-900"
      />
    );
  }

  switch (slug) {
    case 'calzado':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path
            d="M14 40H50V46H14V40ZM17 40L21 24H31L36 33H47C49 33 50 35 50 40H17Z"
            fill="#ffffff"
          />
          <path d="M20 40H37V44H20V40Z" fill="#dc2626" />
        </svg>
      );
    case 'guantes':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path
            d="M19 34V20C19 18.5 22 18.5 22 20V30H24.5V16C24.5 14.3 27.5 14.3 27.5 16V30H30V17C30 15.4 33 15.4 33 17V30H35.5V20C35.5 18.5 38.5 18.5 38.5 20V32L43 27.5C44.4 26.2 46.5 28.2 45 29.8L39.5 40C38 43 35 44 31.5 44H24.5C21.2 44 19 41.5 19 37.5V34Z"
            fill="#ffffff"
          />
          <rect x="20" y="45" width="17" height="5" rx="1.5" fill="#dc2626" />
        </svg>
      );
    case 'gafas':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path d="M11 27H53" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <rect
            x="13"
            y="24"
            width="16"
            height="13"
            rx="4"
            fill="#ef4444"
            fillOpacity="0.25"
            stroke="#ffffff"
            strokeWidth="2.8"
          />
          <rect
            x="35"
            y="24"
            width="16"
            height="13"
            rx="4"
            fill="#ef4444"
            fillOpacity="0.25"
            stroke="#ffffff"
            strokeWidth="2.8"
          />
          <path d="M29 29H35" stroke="#dc2626" strokeWidth="3" />
        </svg>
      );
    case 'careta':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path d="M20 16C20 14 44 14 44 16V23H20V16Z" fill="#dc2626" />
          <path
            d="M20 23H44V34C44 43 37.5 48 32 50C26.5 48 20 43 20 34V23Z"
            fill="#e4e4e7"
            fillOpacity="0.25"
            stroke="#ffffff"
            strokeWidth="2.6"
          />
          <rect
            x="26"
            y="29"
            width="12"
            height="6"
            rx="1.5"
            fill="#18181b"
            stroke="#dc2626"
            strokeWidth="2"
          />
        </svg>
      );
    case 'casco':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path d="M16 37C16 26 23 19 32 19C41 19 48 26 48 37H16Z" fill="#ffffff" />
          <path d="M30 19H34V37H30V19Z" fill="#dc2626" />
          <rect x="12" y="37" width="40" height="5" rx="2" fill="#ffffff" />
        </svg>
      );
    case 'mascarilla':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path
            d="M18 25C18 21 46 21 46 25L44 40C43.5 43.5 38.5 46 32 46C25.5 46 20.5 43.5 20 40L18 25Z"
            fill="#ffffff"
          />
          <circle cx="32" cy="35" r="5.5" fill="#dc2626" />
        </svg>
      );
    case 'auditiva':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path
            d="M18 34V29C18 21 24.2 15 32 15C39.8 15 46 21 46 29V34"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="14" y="28" width="8.5" height="16" rx="4" fill="#dc2626" />
          <rect x="41.5" y="28" width="8.5" height="16" rx="4" fill="#dc2626" />
        </svg>
      );
    case 'autoreflectante':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path
            d="M23 17H41L51 24L46 32L41 29V47H23V29L18 32L13 24L23 17Z"
            fill="#dc2626"
          />
          <path d="M23 35H41V40H23V35Z" fill="#ffffff" />
        </svg>
      );
    case 'mandil':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path d="M24 15H40L38 24H26L24 15ZM21 24H43L46 49H18L21 24Z" fill="#ffffff" />
          <path d="M20 39H44" stroke="#dc2626" strokeWidth="3.5" />
        </svg>
      );
    case 'arnes':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path d="M23 16L20 46M41 16L44 46" stroke="#ffffff" strokeWidth="3.5" />
          <path d="M18 37H46V43H18V37Z" fill="#dc2626" />
          <circle cx="32" cy="23" r="4" fill="#dc2626" />
        </svg>
      );
    case 'termica':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path
            d="M22 17H42L51 24L46 32L42 29V48H22V29L18 32L13 24L22 17Z"
            fill="#52525b"
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <path
            d="M32 20V44M24 28L40 36M40 28L24 36"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none">
          <circle cx="32" cy="32" r="29" fill="#18181b" stroke="#dc2626" strokeWidth="3" />
          <path d="M32 16L46 42H18L32 16Z" fill="#dc2626" />
          <circle cx="32" cy="36" r="2.5" fill="#ffffff" />
        </svg>
      );
  }
}

export default function EpisAppClient(_props: EpisAppClientProps) {
  const [modo, setModo] = useState<'consulta' | 'actualizar'>('consulta');
  const [pedirClave, setPedirClave] = useState<boolean>(false);
  const [claveInput, setClaveInput] = useState<string>('');
  const [errorClave, setErrorClave] = useState<string>('');

  const [operativas, setOperativas] = useState<Operativa[]>(OPERATIVAS_INICIALES);
  const [simbolos, setSimbolos] = useState<SimboloCatalogo[]>(SIMBOLOS_INICIALES);
  const [selectedId, setSelectedId] = useState<string>('radial');

  const [fotoMatrizUrl, setFotoMatrizUrl] = useState<string>('');
  const [nuevaOpNombre, setNuevaOpNombre] = useState<string>('');
  const [nuevoSimboloNombre, setNuevoSimboloNombre] = useState<string>('');
  const [nuevoSimboloImg, setNuevoSimboloImg] = useState<string>('');

  const [opEditId, setOpEditId] = useState<string>('radial');
  const [epiEditSlug, setEpiEditSlug] = useState<string>('gafas');
  const [epiEditLevel, setEpiEditLevel] = useState<'OBLIGATORIO' | 'RECOMENDABLE'>('OBLIGATORIO');
  const [epiEditDetail, setEpiEditDetail] = useState<string>('');

  useEffect(() => {
    try {
      const savedOps = localStorage.getItem(STORAGE_OPS_KEY);
      if (savedOps) {
        const parsedOps = JSON.parse(savedOps) as Operativa[];
        if (Array.isArray(parsedOps) && parsedOps.length > 0) {
          setOperativas(parsedOps);
          setSelectedId(parsedOps[0].id);
          setOpEditId(parsedOps[0].id);
        }
      }
      const savedSimbolos = localStorage.getItem(STORAGE_SIMBOLOS_KEY);
      if (savedSimbolos) {
        const parsedSimbolos = JSON.parse(savedSimbolos) as SimboloCatalogo[];
        if (Array.isArray(parsedSimbolos) && parsedSimbolos.length > 0) {
          setSimbolos(parsedSimbolos);
          setEpiEditSlug(parsedSimbolos[0].slug);
        }
      }
    } catch {
      // Sin accion
    }
  }, []);

  const handleToggleModo = () => {
    if (modo === 'actualizar') {
      setModo('consulta');
      setPedirClave(false);
      setClaveInput('');
      setErrorClave('');
      return;
    }
    setClaveInput('');
    setErrorClave('');
    setPedirClave(true);
  };

  const handleVerificarClave = (e: React.FormEvent) => {
    e.preventDefault();
    if (claveInput.trim() === CLAVE_ACTUALIZAR) {
      setPedirClave(false);
      setClaveInput('');
      setErrorClave('');
      setModo('actualizar');
    } else {
      setErrorClave('Contraseña incorrecta.');
    }
  };

  const guardarCambios = (nextOps: Operativa[], nextSimbolos: SimboloCatalogo[]) => {
    setOperativas(nextOps);
    setSimbolos(nextSimbolos);
    try {
      localStorage.setItem(STORAGE_OPS_KEY, JSON.stringify(nextOps));
      localStorage.setItem(STORAGE_SIMBOLOS_KEY, JSON.stringify(nextSimbolos));
    } catch {
      // Sin accion
    }
  };

  const handleFotoMatrizChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFotoMatrizUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNuevoSimboloImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNuevoSimboloImg(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCrearSimbolo = (e: React.FormEvent) => {
    e.preventDefault();
    const limpio = nuevoSimboloNombre.trim();
    if (!limpio) return;
    const slugBase = limpio
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const slugFinal = slugBase || `simbolo-${Date.now()}`;
    const existe = simbolos.some((s) => s.slug === slugFinal);
    const actualizado: SimboloCatalogo = {
      slug: existe ? `${slugFinal}-${Date.now()}` : slugFinal,
      name: limpio,
      customImageUrl: nuevoSimboloImg || undefined,
    };
    const nextSimbolos = [...simbolos, actualizado];
    guardarCambios(operativas, nextSimbolos);
    setEpiEditSlug(actualizado.slug);
    setNuevoSimboloNombre('');
    setNuevoSimboloImg('');
  };

  const handleAgregarOperativa = (e: React.FormEvent) => {
    e.preventDefault();
    const nombre = nuevaOpNombre.trim();
    if (!nombre) return;
    const nueva: Operativa = {
      id: `op-${Date.now()}`,
      name: nombre,
      epis: [{ slug: 'calzado', name: 'Calzado Seguridad', level: 'OBLIGATORIO' }],
    };
    const nextOps = [...operativas, nueva];
    guardarCambios(nextOps, simbolos);
    setOpEditId(nueva.id);
    setSelectedId(nueva.id);
    setNuevaOpNombre('');
  };

  const handleQuitarOperativa = (id: string) => {
    const nextOps = operativas.filter((o) => o.id !== id);
    const listaFinal = nextOps.length > 0 ? nextOps : OPERATIVAS_INICIALES;
    guardarCambios(listaFinal, simbolos);
    if (selectedId === id) setSelectedId(listaFinal[0].id);
    if (opEditId === id) setOpEditId(listaFinal[0].id);
  };

  const handleAsignarEpiAOperativa = (e: React.FormEvent) => {
    e.preventDefault();
    const sim = simbolos.find((s) => s.slug === epiEditSlug);
    if (!sim) return;

    const nextOps = operativas.map((op) => {
      if (op.id !== opEditId) return op;
      const sinRepetido = op.epis.filter((item) => item.slug !== sim.slug);
      const nuevoReq: EpiReq = {
        slug: sim.slug,
        name: sim.name,
        level: epiEditLevel,
        detail: epiEditDetail.trim() || undefined,
      };
      return {
        ...op,
        epis: [...sinRepetido, nuevoReq],
      };
    });

    guardarCambios(nextOps, simbolos);
    setEpiEditDetail('');
  };

  const handleQuitarEpiDeOperativa = (opId: string, slug: string) => {
    const nextOps = operativas.map((op) => {
      if (op.id !== opId) return op;
      return {
        ...op,
        epis: op.epis.filter((item) => item.slug !== slug),
      };
    });
    guardarCambios(nextOps, simbolos);
  };

  const operativaActual = operativas.find((o) => o.id === selectedId) || operativas[0];
  const operativaEditando = operativas.find((o) => o.id === opEditId);
  const obligatorios = operativaActual ? operativaActual.epis.filter((e) => e.level === 'OBLIGATORIO') : [];
  const recomendables = operativaActual
    ? operativaActual.epis.filter((e) => e.level === 'RECOMENDABLE')
    : [];

  const getCustomImg = (slug: string) => {
    const found = simbolos.find((s) => s.slug === slug);
    return found ? found.customImageUrl : undefined;
  };

  return (
    <div className="min-h-screen bg-zinc-100 font-sans text-zinc-900">
      <header className="bg-zinc-900 border-b-4 border-red-600 px-4 py-3 shadow-sm">
        <div className="max-w-md mx-auto flex items-center justify-between gap-2">
          <LogoReybesa />
          <button
            type="button"
            onClick={handleToggleModo}
            className="bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold uppercase px-3 py-2 rounded-md shrink-0"
          >
            {modo === 'consulta' ? 'Actualizar foto' : 'Ver consulta'}
          </button>
        </div>
      </header>

      {pedirClave ? (
        <div className="max-w-md mx-auto p-4">
          <form
            onSubmit={handleVerificarClave}
            className="bg-white p-4 rounded-xl shadow-xs border border-zinc-200 space-y-3"
          >
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-red-600">
              Acceso a actualizar foto
            </h2>
            <p className="text-xs text-zinc-600">
              Introduce la contraseña para modificar operaciones, símbolos o la foto.
            </p>
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={claveInput}
              onChange={(e) => {
                setClaveInput(e.target.value);
                if (errorClave) setErrorClave('');
              }}
              placeholder="Contraseña"
              className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-sm font-bold tracking-widest"
            />
            {errorClave ? (
              <p className="text-xs font-bold text-red-600">{errorClave}</p>
            ) : null}
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold uppercase py-2.5 rounded-lg"
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setPedirClave(false);
                  setClaveInput('');
                  setErrorClave('');
                }}
                className="bg-zinc-200 hover:bg-zinc-300 text-zinc-900 text-xs font-extrabold uppercase px-4 py-2.5 rounded-lg"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {modo === 'consulta' ? (
        <div className="max-w-md mx-auto p-4 space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-xs border border-zinc-200">
            <label
              htmlFor="operativa-select"
              className="block text-xs font-extrabold uppercase tracking-wider text-red-600 mb-2"
            >
              Elige la operativa
            </label>
            <select
              id="operativa-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full bg-zinc-50 text-zinc-900 font-bold text-base p-3 rounded-lg border-2 border-zinc-900 focus:outline-none focus:border-red-600"
            >
              {operativas.map((op) => (
                <option key={op.id} value={op.id}>
                  {op.name}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-xs border border-zinc-200 space-y-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-white bg-red-600 px-3 py-1.5 rounded-md mb-3">
                Obligatorio ponerse
              </div>
              <div className="grid grid-cols-2 gap-3">
                {obligatorios.map((epi) => (
                  <div
                    key={epi.slug}
                    className="bg-zinc-50 border-2 border-red-600 rounded-xl p-3 flex flex-col items-center text-center"
                  >
                    <DibujoEpi slug={epi.slug} customImageUrl={getCustomImg(epi.slug)} />
                    <span className="mt-2 font-extrabold text-sm text-zinc-900 leading-tight">
                      {epi.name}
                    </span>
                    {epi.detail ? (
                      <span className="mt-1.5 bg-zinc-900 text-white text-xs font-bold px-2.5 py-0.5 rounded-sm uppercase tracking-wide">
                        {epi.detail}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            {recomendables.length > 0 ? (
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-zinc-900 bg-zinc-200 px-3 py-1.5 rounded-md mb-3">
                  Recomendable
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {recomendables.map((epi) => (
                    <div
                      key={epi.slug}
                      className="bg-white border border-zinc-300 rounded-xl p-3 flex flex-col items-center text-center"
                    >
                      <DibujoEpi slug={epi.slug} customImageUrl={getCustomImg(epi.slug)} />
                      <span className="mt-2 font-bold text-sm text-zinc-900 leading-tight">
                        {epi.name}
                      </span>
                      {epi.detail ? (
                        <span className="mt-1.5 bg-zinc-800 text-white text-xs font-semibold px-2.5 py-0.5 rounded-sm">
                          {epi.detail}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto p-4 space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-xs border border-zinc-200 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-red-600">
              1. Subir foto de la matriz
            </h2>
            <input
              type="file"
              accept="image/*"
              onChange={handleFotoMatrizChange}
              className="block w-full text-xs text-zinc-700 file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-zinc-900 file:text-white hover:file:bg-zinc-800"
            />
            {fotoMatrizUrl ? (
              <div className="border border-zinc-300 rounded-lg overflow-hidden bg-zinc-50">
                <img
                  src={fotoMatrizUrl}
                  alt="Foto de la matriz"
                  className="w-full max-h-64 object-contain"
                />
              </div>
            ) : null}
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-zinc-200 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-red-600">
              2. Anadir o quitar operaciones
            </h2>
            <form onSubmit={handleAgregarOperativa} className="flex gap-2">
              <input
                type="text"
                value={nuevaOpNombre}
                onChange={(e) => setNuevaOpNombre(e.target.value)}
                placeholder="Nombre nueva operacion..."
                className="flex-1 bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-sm font-medium"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold uppercase px-3.5 py-2 rounded-lg shrink-0"
              >
                Anadir
              </button>
            </form>

            <div className="max-h-48 overflow-y-auto divide-y divide-zinc-100 border border-zinc-200 rounded-lg">
              {operativas.map((op) => (
                <div key={op.id} className="flex items-center justify-between px-3 py-2 text-xs">
                  <span className="font-semibold text-zinc-800 truncate pr-2">{op.name}</span>
                  <button
                    type="button"
                    onClick={() => handleQuitarOperativa(op.id)}
                    className="text-red-600 font-bold hover:underline shrink-0"
                  >
                    Quitar
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-zinc-200 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-red-600">
              3. Anadir nuevo simbolo
            </h2>
            <form onSubmit={handleCrearSimbolo} className="space-y-2.5">
              <input
                type="text"
                value={nuevoSimboloNombre}
                onChange={(e) => setNuevoSimboloNombre(e.target.value)}
                placeholder="Nombre del simbolo (ej. Pantalla facial...)"
                className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-sm font-medium"
              />
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleNuevoSimboloImg}
                  className="block w-full text-xs text-zinc-700 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-zinc-200 file:text-zinc-900"
                />
                {nuevoSimboloImg ? (
                  <img
                    src={nuevoSimboloImg}
                    alt="Vista simbolo"
                    className="w-10 h-10 rounded-full object-cover border border-zinc-300 shrink-0"
                  />
                ) : null}
              </div>
              <button
                type="submit"
                className="w-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-extrabold uppercase py-2.5 rounded-lg"
              >
                Guardar simbolo
              </button>
            </form>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-xs border border-zinc-200 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-red-600">
              4. Simbolos de cada operativa
            </h2>
            <form onSubmit={handleAsignarEpiAOperativa} className="space-y-2.5">
              <select
                value={opEditId}
                onChange={(e) => setOpEditId(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-300 rounded-lg p-2.5 text-sm font-bold"
              >
                {operativas.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.name}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={epiEditSlug}
                  onChange={(e) => setEpiEditSlug(e.target.value)}
                  className="bg-zinc-50 border border-zinc-300 rounded-lg p-2 text-xs font-bold"
                >
                  {simbolos.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>

                <select
                  value={epiEditLevel}
                  onChange={(e) =>
                    setEpiEditLevel(e.target.value as 'OBLIGATORIO' | 'RECOMENDABLE')
                  }
                  className="bg-zinc-50 border border-zinc-300 rounded-lg p-2 text-xs font-bold"
                >
                  <option value="OBLIGATORIO">Obligatorio</option>
                  <option value="RECOMENDABLE">Recomendable</option>
                </select>
              </div>

              <input
                type="text"
                value={epiEditDetail}
                onChange={(e) => setEpiEditDetail(e.target.value)}
                placeholder="Detalle opcional (ej. Anti-Corte, FFP3...)"
                className="w-full bg-zinc-50 border border-zinc-300 rounded-lg px-3 py-2 text-xs font-medium"
              />

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold uppercase py-2.5 rounded-lg"
              >
                Asignar simbolo a operativa
              </button>
            </form>

            {operativaEditando ? (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] font-bold uppercase text-zinc-500">
                  Simbolos actuales de esta operativa:
                </p>
                {operativaEditando.epis.map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-center justify-between bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 text-xs"
                  >
                    <span>
                      <strong>{item.name}</strong> ({item.level})
                      {item.detail ? ` · ${item.detail}` : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuitarEpiDeOperativa(opEditId, item.slug)}
                      className="text-red-600 font-bold hover:underline"
                    >
                      Quitar
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
