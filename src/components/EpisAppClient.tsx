'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Wifi,
  WifiOff,
  X,
  Table,
  ListChecks,
  Wrench,
  Settings,
  CheckSquare,
  Square,
  RotateCcw,
} from 'lucide-react';

type EpiType = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  sortOrder: number;
};

type Requirement = {
  id: string;
  operationId: string;
  epiTypeId: string;
  level: 'OBLIGATORIO' | 'RECOMENDABLE';
  detail: string | null;
  epiType: EpiType;
};

type Operation = {
  id: string;
  slug: string;
  name: string;
  category: string;
  keywords: string;
  isBaseRule: boolean;
  sortOrder: number;
  requirements: Requirement[];
};

type Incident = {
  id: string;
  mechanicName: string;
  vanOrZone: string | null;
  epiTypeId: string;
  reason: string;
  createdAt: string;
  epiType: EpiType;
};

type Props = {
  initialMeta: any;
  initialEpiTypes: EpiType[];
  initialOperations: Operation[];
  initialIncidents: Incident[];
};

const CACHE_KEY = 'epis_reybesa_offline_v1';

/**
 * Ilustraciones tipo pictograma de seguridad industrial (estilo cartel PRL)
 */
const EpiIllustration = ({
  slug,
  className = 'w-11 h-11',
}: {
  slug: string;
  className?: string;
}) => {
  switch (slug) {
    case 'calzado':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M15 39H49V45H15V39ZM18 39L22 25H31L36 33H46C48 33 49 35 49 39H18Z"
            fill="#f8fafc"
          />
          <path d="M21 39H36V43H21V39Z" fill="#f59e0b" />
          <path d="M24 27L26 31M28 27L30 31" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'guantes':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M20 34V21C20 19.5 22.5 19.5 22.5 21V30H24.5V17C24.5 15.3 27.5 15.3 27.5 17V30H29.5V18C29.5 16.4 32.5 16.4 32.5 18V30H34.5V21C34.5 19.5 37 19.5 37 21V32L41.5 27.5C42.8 26.2 44.8 28 43.5 29.5L38.5 39C37 42 34.5 43 31.5 43H25C22 43 20 40.5 20 37V34Z"
            fill="#f8fafc"
          />
          <rect x="21" y="44" width="16" height="5" rx="1.5" fill="#f59e0b" />
        </svg>
      );
    case 'gafas':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M12 27H52" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
          <rect x="14" y="25" width="15" height="12" rx="3.5" fill="#38bdf8" fillOpacity="0.35" stroke="#f8fafc" strokeWidth="2.8" />
          <rect x="35" y="25" width="15" height="12" rx="3.5" fill="#38bdf8" fillOpacity="0.35" stroke="#f8fafc" strokeWidth="2.8" />
          <path d="M29 29H35" stroke="#f59e0b" strokeWidth="3" />
        </svg>
      );
    case 'careta':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M21 17C21 15 43 15 43 17V23H21V17Z"
            fill="#f59e0b"
          />
          <path
            d="M21 23H43V34C43 42 37 47 32 49C27 47 21 42 21 34V23Z"
            fill="#94a3b8"
            fillOpacity="0.35"
            stroke="#f8fafc"
            strokeWidth="2.5"
          />
          <rect x="26" y="29" width="12" height="6" rx="1.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.8" />
        </svg>
      );
    case 'casco':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M17 37C17 26.5 23.5 20 32 20C40.5 20 47 26.5 47 37H17Z"
            fill="#f8fafc"
          />
          <path d="M30 20H34V37H30V20Z" fill="#f59e0b" />
          <rect x="13" y="37" width="38" height="4.5" rx="2" fill="#f8fafc" />
        </svg>
      );
    case 'mascarilla':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M19 26C19 22 45 22 45 26L43 39C42.5 42.5 38 45 32 45C26 45 21.5 42.5 21 39L19 26Z"
            fill="#f8fafc"
          />
          <circle cx="32" cy="35" r="5" fill="#f59e0b" />
          <path d="M19 29L14 27M45 29L50 27M20 38L14 40M44 38L50 40" stroke="#cbd5e1" strokeWidth="2" />
        </svg>
      );
    case 'auditiva':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M19 34V29C19 21.5 24.8 16 32 16C39.2 16 45 21.5 45 29V34"
            stroke="#f8fafc"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="15" y="28" width="8" height="15" rx="4" fill="#f59e0b" />
          <rect x="41" y="28" width="8" height="15" rx="4" fill="#f59e0b" />
        </svg>
      );
    case 'autoreflectante':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M24 18H40L50 25L45 32L40 29V46H24V29L19 32L14 25L24 18Z"
            fill="#facc15"
          />
          <path d="M24 35H40V39H24V35Z" fill="#e2e8f0" />
        </svg>
      );
    case 'mandil':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path
            d="M25 16H39L37 25H27L25 16ZM22 25H42L45 48H19L22 25Z"
            fill="#38bdf8"
          />
          <path d="M21 39H43" stroke="#f59e0b" strokeWidth="3" />
        </svg>
      );
    case 'arnes':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <path d="M24 17L21 45M40 17L43 45" stroke="#f8fafc" strokeWidth="3.5" />
          <path d="M19 37H45V42H19V37Z" fill="#f59e0b" />
          <circle cx="32" cy="24" r="3.5" fill="#f59e0b" />
        </svg>
      );
    case 'termica':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
          <path
            d="M23 18H41L50 25L45 32L41 29V47H23V29L19 32L14 25L23 18Z"
            fill="#0284c7"
            stroke="#bae6fd"
            strokeWidth="1.5"
          />
          <path d="M32 21V43M25 28L39 36M39 28L25 36" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
          <circle cx="32" cy="32" r="10" fill="#f59e0b" />
        </svg>
      );
  }
};

export default function EpisAppClient({
  initialMeta,
  initialEpiTypes,
  initialOperations,
  initialIncidents,
}: Props) {
  const [meta, setMeta] = useState(initialMeta);
  const [epiTypes, setEpiTypes] = useState<EpiType[]>(initialEpiTypes);
  const [operations, setOperations] = useState<Operation[]>(initialOperations);
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);

  const [isOnline, setIsOnline] = useState(true);
  const [lastSync, setLastSync] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'consulta' | 'matriz' | 'admin'>('consulta');

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedOpIds, setSelectedOpIds] = useState<string[]>([]);
  const [checkedEpis, setCheckedEpis] = useState<Record<string, boolean>>({});

  const [showIncidentModal, setShowIncidentModal] = useState(false);
  const [incName, setIncName] = useState('');
  const [incZone, setIncZone] = useState('');
  const [incEpiId, setIncEpiId] = useState('');
  const [incReason, setIncReason] = useState('Sin stock en furgón');
  const [sendingInc, setSendingInc] = useState(false);

  const [adminPin, setAdminPin] = useState('');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [editOpId, setEditOpId] = useState('');
  const [editEpiId, setEditEpiId] = useState('');
  const [editLevel, setEditLevel] = useState<'OBLIGATORIO' | 'RECOMENDABLE' | 'NINGUNO'>('OBLIGATORIO');
  const [editDetail, setEditDetail] = useState('');
  const [savingAdmin, setSavingAdmin] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if (initialOperations.length > 0) {
      const now = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          meta: initialMeta,
          epiTypes: initialEpiTypes,
          operations: initialOperations,
          savedAt: now,
        })
      );
      setLastSync(now);
    } else {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        setMeta(parsed.meta);
        setEpiTypes(parsed.epiTypes || []);
        setOperations(parsed.operations || []);
        setLastSync(parsed.savedAt || 'Caché local');
      }
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [initialMeta, initialEpiTypes, initialOperations]);

  const refreshData = async () => {
    try {
      const res = await fetch('/api/matrix');
      if (!res.ok) return;
      const data = await res.json();
      setMeta(data.meta);
      setEpiTypes(data.epiTypes);
      setOperations(data.operations);
      setIncidents(data.incidents || []);
      const now = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
      setLastSync(now);
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          meta: data.meta,
          epiTypes: data.epiTypes,
          operations: data.operations,
          savedAt: now,
        })
      );
    } catch (e) {
      console.error('Sin conexión para refrescar', e);
    }
  };

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(operations.filter((o) => !o.isBaseRule).map((o) => o.category))
    );
    return ['Todas', ...cats];
  }, [operations]);

  const filteredOperations = useMemo(() => {
    return operations.filter((op) => {
      if (op.isBaseRule) return false;
      const matchCat = selectedCategory === 'Todas' || op.category === selectedCategory;
      const q = search.toLowerCase().trim();
      const matchText =
        !q ||
        op.name.toLowerCase().includes(q) ||
        op.keywords.toLowerCase().includes(q) ||
        op.requirements.some((r) => r.detail?.toLowerCase().includes(q));
      return matchCat && matchText;
    });
  }, [operations, selectedCategory, search]);

  const toggleOperation = (id: string) => {
    setSelectedOpIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const consolidatedEpis = useMemo(() => {
    const baseOps = operations.filter((o) => o.isBaseRule);
    const activeOps = [
      ...baseOps,
      ...operations.filter((o) => selectedOpIds.includes(o.id)),
    ];

    const map = new Map<
      string,
      {
        epiType: EpiType;
        level: 'OBLIGATORIO' | 'RECOMENDABLE';
        details: Set<string>;
        sources: string[];
      }
    >();

    for (const op of activeOps) {
      for (const req of op.requirements) {
        const existing = map.get(req.epiTypeId);
        if (!existing) {
          const details = new Set<string>();
          if (req.detail) details.add(req.detail);
          map.set(req.epiTypeId, {
            epiType: req.epiType,
            level: req.level,
            details,
            sources: op.isBaseRule ? ['Norma Base'] : [op.name],
          });
        } else {
          if (req.level === 'OBLIGATORIO') {
            existing.level = 'OBLIGATORIO';
          }
          if (req.detail) {
            existing.details.add(req.detail);
          }
          if (!op.isBaseRule && !existing.sources.includes(op.name)) {
            existing.sources.push(op.name);
          }
        }
      }
    }

    const all = Array.from(map.values()).sort(
      (a, b) => a.epiType.sortOrder - b.epiType.sortOrder
    );

    return {
      obligatorios: all.filter((i) => i.level === 'OBLIGATORIO'),
      recomendables: all.filter((i) => i.level === 'RECOMENDABLE'),
    };
  }, [operations, selectedOpIds]);

  const handleSendIncident = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!incName.trim() || !incEpiId) return;
    setSendingInc(true);
    try {
      const res = await fetch('/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mechanicName: incName,
          vanOrZone: incZone,
          epiTypeId: incEpiId,
          reason: incReason,
        }),
      });
      if (res.ok) {
        setShowIncidentModal(false);
        setIncName('');
        setIncZone('');
        await refreshData();
        alert('Aviso registrado correctamente para almacén / PRL.');
      }
    } finally {
      setSendingInc(false);
    }
  };

  const handleSaveAdminReq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editOpId || !editEpiId) return;
    setSavingAdmin(true);
    try {
      const res = await fetch('/api/admin/requirement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin: adminPin,
          operationId: editOpId,
          epiTypeId: editEpiId,
          level: editLevel,
          detail: editDetail,
        }),
      });
      if (res.ok) {
        await refreshData();
        alert('Matriz actualizada en base de datos.');
      } else {
        alert('Error: verifica el PIN de administrador.');
      }
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleResolveIncident = async (id: string) => {
    const res = await fetch('/api/incidents', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, pin: adminPin }),
    });
    if (res.ok) refreshData();
  };

  return (
    <div className="max-w-3xl mx-auto pb-24">
      <header className="bg-slate-900 text-white px-4 py-4 sticky top-0 z-30 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <EpiIllustration slug="casco" className="w-11 h-11 shrink-0" />
            <div>
              <h1 className="font-bold text-lg leading-tight">
                EPIs en Campo · {meta?.company || 'Reybesa'}
              </h1>
              <p className="text-xs text-slate-400">
                Doc: {meta?.code || 'REG-004.03'} · Rev. {meta?.docDate || '03/03/2022'}
              </p>
            </div>
          </div>

          <span
            className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${
              isOnline
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}
          >
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 mt-3 bg-slate-800 p-1 rounded-xl text-sm font-medium">
          <button
            onClick={() => setActiveTab('consulta')}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition ${
              activeTab === 'consulta'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            Consulta
          </button>
          <button
            onClick={() => setActiveTab('matriz')}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition ${
              activeTab === 'matriz'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Table className="w-4 h-4" />
            Matriz
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-lg transition ${
              activeTab === 'admin'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4" />
            Gestión
            {incidents.length > 0 && (
              <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {incidents.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {activeTab === 'consulta' && (
        <main className="px-4 pt-4 space-y-5">
          {/* Cinta visual de los 11 EPIs del cartel */}
          {epiTypes.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Equipos de Protección Individual (11)
              </p>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {epiTypes.map((epi) => (
                  <div
                    key={epi.id}
                    className="flex flex-col items-center text-center min-w-[68px] shrink-0"
                  >
                    <EpiIllustration slug={epi.slug} className="w-11 h-11" />
                    <span className="text-[10px] font-semibold text-slate-700 leading-tight mt-1">
                      {epi.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bloque Consolidado con Dibujos */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-800 text-white px-4 py-3 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-sm uppercase tracking-wider text-amber-400">
                  {selectedOpIds.length === 0
                    ? 'Equipo Base (Selecciona tareas abajo)'
                    : `EPIs Necesarios (${selectedOpIds.length} ${
                        selectedOpIds.length === 1 ? 'tarea' : 'tareas'
                      })`}
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Toca cada EPI para marcarlo antes de bajar del furgón
                </p>
              </div>
              {selectedOpIds.length > 0 && (
                <button
                  onClick={() => {
                    setSelectedOpIds([]);
                    setCheckedEpis({});
                  }}
                  className="flex items-center gap-1 text-xs bg-slate-700 hover:bg-slate-600 px-2.5 py-1.5 rounded-lg text-slate-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Limpiar
                </button>
              )}
            </div>

            <div className="p-4 space-y-4">
              <div>
                <div className="flex items-center gap-1.5 text-amber-800 font-bold text-xs uppercase tracking-wide mb-2.5">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  Obligatorios ({consolidatedEpis.obligatorios.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {consolidatedEpis.obligatorios.map((item) => {
                    const checked = !!checkedEpis[item.epiType.id];
                    return (
                      <button
                        key={item.epiType.id}
                        onClick={() =>
                          setCheckedEpis((p) => ({
                            ...p,
                            [item.epiType.id]: !p[item.epiType.id],
                          }))
                        }
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition ${
                          checked
                            ? 'bg-amber-50/50 border-amber-300 opacity-70'
                            : 'bg-amber-50 border-amber-400 shadow-xs'
                        }`}
                      >
                        <EpiIllustration slug={item.epiType.slug} className="w-12 h-12 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className={`font-bold text-slate-900 text-sm leading-snug ${
                                checked ? 'line-through' : ''
                              }`}
                            >
                              {item.epiType.name}
                            </span>
                            {checked ? (
                              <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                            ) : (
                              <Square className="w-5 h-5 text-amber-700 shrink-0" />
                            )}
                          </div>
                          {item.details.size > 0 && (
                            <div className="mt-1 flex flex-wrap gap-1">
                              {Array.from(item.details).map((det) => (
                                <span
                                  key={det}
                                  className="inline-block bg-amber-600 text-white text-xs font-bold px-2 py-0.5 rounded"
                                >
                                  {det}
                                </span>
                              ))}
                            </div>
                          )}
                          <p className="text-[11px] text-slate-500 mt-1 truncate">
                            Por: {item.sources.join(' + ')}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {consolidatedEpis.recomendables.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-xs uppercase tracking-wide mb-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Recomendables ({consolidatedEpis.recomendables.length})
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {consolidatedEpis.recomendables.map((item) => {
                      const checked = !!checkedEpis[item.epiType.id];
                      return (
                        <button
                          key={item.epiType.id}
                          onClick={() =>
                            setCheckedEpis((p) => ({
                              ...p,
                              [item.epiType.id]: !p[item.epiType.id],
                            }))
                          }
                          className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition ${
                            checked
                              ? 'bg-emerald-50/40 border-emerald-200 opacity-70'
                              : 'bg-emerald-50 border-emerald-400'
                          }`}
                        >
                          <EpiIllustration slug={item.epiType.slug} className="w-12 h-12 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`font-bold text-slate-900 text-sm leading-snug ${
                                  checked ? 'line-through' : ''
                                }`}
                              >
                                {item.epiType.name}
                              </span>
                              {checked ? (
                                <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                              ) : (
                                <Square className="w-5 h-5 text-emerald-700 shrink-0" />
                              )}
                            </div>
                            {item.details.size > 0 && (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {Array.from(item.details).map((det) => (
                                  <span
                                    key={det}
                                    className="inline-block bg-emerald-700 text-white text-xs font-semibold px-2 py-0.5 rounded"
                                  >
                                    {det}
                                  </span>
                                ))}
                              </div>
                            )}
                            <p className="text-[11px] text-slate-500 mt-1 truncate">
                              Por: {item.sources.join(' + ')}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Selector de tareas con miniaturas de los EPIs implicados */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
                <Wrench className="w-4 h-4 text-amber-600" />
                ¿Qué trabajos vas a realizar?
              </h3>
              <button
                onClick={() => {
                  setIncEpiId(epiTypes[0]?.id || '');
                  setShowIncidentModal(true);
                }}
                className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                Falta / Rotura EPI
              </button>
            </div>

            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar tarea (ej. radial, soldar, batería, altura, FFP3...)"
                className="w-full pl-11 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {filteredOperations.map((op) => {
                const isSelected = selectedOpIds.includes(op.id);
                const obReqs = op.requirements.filter((r) => r.level === 'OBLIGATORIO');
                const recReqs = op.requirements.filter((r) => r.level === 'RECOMENDABLE');

                return (
                  <button
                    key={op.id}
                    onClick={() => toggleOperation(op.id)}
                    className={`p-3.5 rounded-xl border text-left transition flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <div className="space-y-2 min-w-0 flex-1">
                      <div className="font-bold text-sm leading-snug">{op.name}</div>

                      {/* Mini dibujos de EPIs de la operación */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {obReqs.map((r) => (
                          <span
                            key={r.id}
                            title={`${r.epiType.name} (Obligatorio)${r.detail ? ` - ${r.detail}` : ''}`}
                            className="inline-flex items-center gap-1 bg-amber-100 text-amber-950 border border-amber-300 px-1.5 py-0.5 rounded-md text-[11px] font-semibold"
                          >
                            <EpiIllustration slug={r.epiType.slug} className="w-5 h-5" />
                            <span>{r.detail || r.epiType.name}</span>
                          </span>
                        ))}
                        {recReqs.map((r) => (
                          <span
                            key={r.id}
                            title={`${r.epiType.name} (Recomendable)${r.detail ? ` - ${r.detail}` : ''}`}
                            className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-950 border border-emerald-300 px-1.5 py-0.5 rounded-md text-[11px] font-medium"
                          >
                            <EpiIllustration slug={r.epiType.slug} className="w-5 h-5" />
                            <span>Rec: {r.detail || r.epiType.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold'
                          : 'border-slate-300'
                      }`}
                    >
                      {isSelected ? '✓' : '+'}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {activeTab === 'matriz' && (
        <main className="px-4 pt-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">
                Desliza horizontalmente para ver los 11 EPIs
              </span>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 bg-amber-400 text-slate-950 font-bold rounded">
                  Obligatorio
                </span>
                <span className="px-2 py-0.5 bg-emerald-400 text-slate-950 font-bold rounded">
                  Recomendable
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-2.5 text-left sticky left-0 bg-slate-800 z-10 min-w-[175px] border-r border-slate-700">
                      Operación
                    </th>
                    {epiTypes.map((epi) => (
                      <th
                        key={epi.id}
                        className="p-2 text-center min-w-[100px] border-r border-slate-700 align-bottom"
                      >
                        <div className="flex flex-col items-center gap-1">
                          <EpiIllustration slug={epi.slug} className="w-9 h-9" />
                          <span className="text-[10px] leading-tight">{epi.name}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {operations.map((op) => (
                    <tr key={op.id} className="border-b border-slate-200">
                      <td className="p-2.5 font-semibold text-slate-800 sticky left-0 bg-white z-10 border-r border-slate-200">
                        {op.name}
                      </td>
                      {epiTypes.map((epi) => {
                        const req = op.requirements.find((r) => r.epiTypeId === epi.id);
                        if (!req) {
                          return (
                            <td
                              key={epi.id}
                              className="p-2 text-center border-r border-slate-100 bg-slate-50/40"
                            >
                              —
                            </td>
                          );
                        }
                        const isOb = req.level === 'OBLIGATORIO';
                        return (
                          <td
                            key={epi.id}
                            className={`p-1.5 text-center border-r border-slate-200 font-semibold ${
                              isOb
                                ? 'bg-amber-300/80 text-slate-950'
                                : 'bg-emerald-300/70 text-slate-950'
                            }`}
                          >
                            <div>{isOb ? 'Obligatorio' : 'Recomendable'}</div>
                            {req.detail && (
                              <div className="text-[10px] font-normal leading-tight mt-0.5">
                                {req.detail}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {activeTab === 'admin' && (
        <main className="px-4 pt-4 space-y-5">
          {!adminUnlocked ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-sm mx-auto text-center space-y-3">
              <h2 className="font-bold text-slate-800">Acceso Responsable PRL / Taller</h2>
              <p className="text-xs text-slate-500">
                Introduce el PIN para editar la matriz o gestionar reposición de EPIs (por defecto: 1234)
              </p>
              <input
                type="password"
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value)}
                placeholder="PIN"
                className="w-full text-center tracking-widest text-lg font-bold border border-slate-300 rounded-xl py-2"
              />
              <button
                onClick={() => setAdminUnlocked(true)}
                className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl"
              >
                Entrar
              </button>
            </div>
          ) : (
            <>
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  Avisos de Falta / Deterioro de EPI ({incidents.length})
                </h2>
                {incidents.length === 0 ? (
                  <p className="text-xs text-slate-500">No hay incidencias pendientes.</p>
                ) : (
                  <div className="space-y-2">
                    {incidents.map((inc) => (
                      <div
                        key={inc.id}
                        className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <EpiIllustration slug={inc.epiType.slug} className="w-9 h-9 shrink-0" />
                          <div>
                            <div className="font-bold text-sm text-slate-900">
                              {inc.epiType.name} — {inc.reason}
                            </div>
                            <div className="text-xs text-slate-600">
                              Mecánico: <strong>{inc.mechanicName}</strong>{' '}
                              {inc.vanOrZone && `(${inc.vanOrZone})`}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleResolveIncident(inc.id)}
                          className="bg-emerald-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shrink-0"
                        >
                          Repuesto ✓
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSaveAdminReq}
                className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3"
              >
                <h2 className="font-bold text-slate-800">Modificar Requisito en Matriz</h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Operación
                  </label>
                  <select
                    value={editOpId}
                    onChange={(e) => setEditOpId(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                    required
                  >
                    <option value="">Selecciona operación...</option>
                    {operations.map((op) => (
                      <option key={op.id} value={op.id}>
                        {op.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">EPI</label>
                  <select
                    value={editEpiId}
                    onChange={(e) => setEditEpiId(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                    required
                  >
                    <option value="">Selecciona EPI...</option>
                    {epiTypes.map((epi) => (
                      <option key={epi.id} value={epi.id}>
                        {epi.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Nivel</label>
                    <select
                      value={editLevel}
                      onChange={(e) => setEditLevel(e.target.value as any)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                    >
                      <option value="OBLIGATORIO">Obligatorio</option>
                      <option value="RECOMENDABLE">Recomendable</option>
                      <option value="NINGUNO">No aplica (Quitar)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Detalle / Matiz
                    </label>
                    <input
                      type="text"
                      value={editDetail}
                      onChange={(e) => setEditDetail(e.target.value)}
                      placeholder="Ej: FFP3, Anti-corte..."
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingAdmin}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 rounded-xl"
                >
                  {savingAdmin ? 'Guardando...' : 'Guardar en Base de Datos'}
                </button>
              </form>
            </>
          )}
        </main>
      )}

      {showIncidentModal && (
        <div className="fixed inset-0 bg-slate-950/60 z-50 flex items-end sm:items-center justify-center p-4">
          <form
            onSubmit={handleSendIncident}
            className="bg-white w-full max-w-md rounded-2xl p-5 space-y-3 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Avisar Falta o Rotura de EPI</h3>
              <button type="button" onClick={() => setShowIncidentModal(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Tu nombre *</label>
              <input
                type="text"
                required
                value={incName}
                onChange={(e) => setIncName(e.target.value)}
                placeholder="Ej. Carlos"
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Furgón / Obra / Cliente
              </label>
              <input
                type="text"
                value={incZone}
                onChange={(e) => setIncZone(e.target.value)}
                placeholder="Ej. Furgón 3 / Cliente Tudela"
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                EPI afectado *
              </label>
              <select
                value={incEpiId}
                onChange={(e) => setIncEpiId(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              >
                {epiTypes.map((epi) => (
                  <option key={epi.id} value={epi.id}>
                    {epi.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Motivo</label>
              <select
                value={incReason}
                onChange={(e) => setIncReason(e.target.value)}
                className="w-full border border-slate-300 rounded-xl p-2.5 text-sm"
              >
                <option value="Sin stock en furgón">Sin stock en furgón</option>
                <option value="Deteriorado / Roto">Deteriorado / Roto</option>
                <option value="Filtro / Caducidad agotada">Filtro / Caducidad agotada</option>
                <option value="Talla incorrecta">Talla incorrecta</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={sendingInc}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl mt-2"
            >
              {sendingInc ? 'Enviando...' : 'Enviar Aviso'}
            </button>
          </form>
        </div>
      )}

      <footer className="text-center text-[11px] text-slate-400 mt-8 px-4">
        Sincronizado: {lastSync || 'En línea'} · Uso interno prevención de riesgos
      </footer>
    </div>
  );
}
