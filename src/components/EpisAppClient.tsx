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
  level: 'OBLIGATORIO' | 'RECOMENDABLE' | string;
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

function EpiIllustration({ slug, sizeClass = 'w-11 h-11' }: { slug: string; sizeClass?: string }) {
  if (slug === 'calzado') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <path d="M15 39H49V45H15V39ZM18 39L22 25H31L36 33H46C48 33 49 35 49 39H18Z" fill="#f8fafc" />
        <path d="M21 39H36V43H21V39Z" fill="#f59e0b" />
      </svg>
    );
  }
  if (slug === 'guantes') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <path
          d="M20 34V21C20 19.5 22.5 19.5 22.5 21V30H24.5V17C24.5 15.3 27.5 15.3 27.5 17V30H29.5V18C29.5 16.4 32.5 16.4 32.5 18V30H34.5V21C34.5 19.5 37 19.5 37 21V32L41.5 27.5C42.8 26.2 44.8 28 43.5 29.5L38.5 39C37 42 34.5 43 31.5 43H25C22 43 20 40.5 20 37V34Z"
          fill="#f8fafc"
        />
        <rect x="21" y="44" width="16" height="5" rx="1.5" fill="#f59e0b" />
      </svg>
    );
  }
  if (slug === 'gafas') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <path d="M12 27H52" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
        <rect x="14" y="25" width="15" height="12" rx="3.5" fill="#38bdf8" fillOpacity="0.35" stroke="#f8fafc" strokeWidth="2.8" />
        <rect x="35" y="25" width="15" height="12" rx="3.5" fill="#38bdf8" fillOpacity="0.35" stroke="#f8fafc" strokeWidth="2.8" />
        <path d="M29 29H35" stroke="#f59e0b" strokeWidth="3" />
      </svg>
    );
  }
  if (slug === 'careta') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <path d="M21 17C21 15 43 15 43 17V23H21V17Z" fill="#f59e0b" />
        <path d="M21 23H43V34C43 42 37 47 32 49C27 47 21 42 21 34V23Z" fill="#94a3b8" fillOpacity="0.35" stroke="#f8fafc" strokeWidth="2.5" />
        <rect x="26" y="29" width="12" height="6" rx="1.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.8" />
      </svg>
    );
  }
  if (slug === 'casco') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <path d="M17 37C17 26.5 23.5 20 32 20C40.5 20 47 26.5 47 37H17Z" fill="#f8fafc" />
        <path d="M30 20H34V37H30V20Z" fill="#f59e0b" />
        <rect x="13" y="37" width="38" height="4.5" rx="2" fill="#f8fafc" />
      </svg>
    );
  }
  if (slug === 'mascarilla') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <path d="M19 26C19 22 45 22 45 26L43 39C42.5 42.5 38 45 32 45C26 45 21.5 42.5 21 39L19 26Z" fill="#f8fafc" />
        <circle cx="32" cy="35" r="5" fill="#f59e0b" />
      </svg>
    );
  }
  if (slug === 'auditiva') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
        <path d="M19 34V29C19 21.5 24.8 16 32 16C39.2 16 45 21.5 45 29V34" stroke="#f8fafc" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="15" y="28" width="8" height="15" rx="4" fill="#f59e0b" />
        <rect x="41" y="28" width="8" height="15" rx="4" fill="#f59e0b" />
      </svg>
    );
  }
  if (slug === 'autoreflectante') {
    return (
      <svg viewBox="0 0 64 64" className={sizeClass} fill="none">
        <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f
