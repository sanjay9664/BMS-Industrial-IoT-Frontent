import React from 'react';
import type { IsmartLocationType } from '../ismartStore';

export function LocationIllustration({ type }: { type: IsmartLocationType }) {
  if (type === 'SITE_BUILDING') {
    return (
      <svg viewBox="0 0 260 150" width="220" height="128" aria-hidden="true">
        <defs>
          <linearGradient id="siteBldgIso" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
        </defs>
        <polygon points="130,136 30,96 130,58 230,96" fill="url(#siteBldgIso)" />
        <polygon points="88,92 88,36 130,20 130,76" fill="#0F4C81" />
        <polygon points="130,76 130,20 172,36 172,92" fill="#069FF0" />
        <polygon points="88,36 130,20 172,36 130,52" fill="#38BDF8" />
        <rect x="98" y="42" width="10" height="8" rx="1" fill="#BAE6FD" />
        <rect x="112" y="36" width="10" height="8" rx="1" fill="#BAE6FD" />
        <rect x="98" y="56" width="10" height="8" rx="1" fill="#BAE6FD" />
        <rect x="112" y="50" width="10" height="8" rx="1" fill="#BAE6FD" />
        <rect x="138" y="38" width="10" height="8" rx="1" fill="#E0F2FE" />
        <rect x="152" y="44" width="10" height="8" rx="1" fill="#E0F2FE" />
        <rect x="138" y="52" width="10" height="8" rx="1" fill="#E0F2FE" />
        <rect x="152" y="58" width="10" height="8" rx="1" fill="#E0F2FE" />
        <circle cx="192" cy="76" r="10" fill="#EC4899" opacity="0.9" />
        <circle cx="64" cy="84" r="8" fill="#0D9488" opacity="0.9" />
      </svg>
    );
  }

  if (type === 'ASSET') {
    return (
      <svg viewBox="0 0 260 150" width="220" height="128" aria-hidden="true">
        <polygon points="130,136 34,96 130,56 226,96" fill="#E0F2FE" />
        <rect x="86" y="34" width="88" height="68" rx="8" fill="#0F172A" />
        <rect x="94" y="42" width="72" height="52" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="112" cy="58" r="8" fill="#06C7F5" />
        <circle cx="136" cy="58" r="8" fill="#16A36A" />
        <rect x="104" y="74" width="52" height="10" rx="2" fill="#334155" />
        <rect x="108" y="77" width="26" height="4" rx="1" fill="#38BDF8" />
      </svg>
    );
  }

  if (type === 'DEVICE') {
    return (
      <svg viewBox="0 0 260 150" width="220" height="128" aria-hidden="true">
        <ellipse cx="130" cy="112" rx="74" ry="22" fill="#CCFBF1" />
        <rect x="96" y="34" width="68" height="72" rx="10" fill="#063970" />
        <rect x="105" y="44" width="50" height="28" rx="4" fill="#0EA5E9" />
        <line x1="112" y1="54" x2="148" y2="54" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="112" y1="62" x2="136" y2="62" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="114" cy="88" r="4" fill="#22C55E" />
        <circle cx="130" cy="88" r="4" fill="#38BDF8" />
        <circle cx="146" cy="88" r="4" fill="#F59E0B" />
      </svg>
    );
  }

  // Isometric terrain illustration for Company / Organization / Zone / Area
  return (
    <svg viewBox="0 0 280 165" width="235" height="138" aria-hidden="true">
      <defs>
        <linearGradient id="terrainBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D1FAE5" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      <path d="M40 84 L92 34 L132 72 L162 46 L212 88 Z" fill="#CBD5E1" opacity="0.45" />
      <polygon points="140,152 24,104 140,56 256,104" fill="url(#terrainBg)" stroke="#99F6E4" strokeWidth="1.5" />
      <path d="M56 104 Q112 84 148 112 T224 100" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
      <polygon points="198,118 182,110 182,92 198,100" fill="#DB2777" />
      <polygon points="198,118 214,110 214,92 198,100" fill="#F472B6" />
      <polygon points="198,100 182,92 198,84 214,92" fill="#FBCFE8" />
      <polygon points="74,106 60,99 60,84 74,91" fill="#0F766E" />
      <polygon points="74,106 88,99 88,84 74,91" fill="#14B8A6" />
      <polygon points="74,91 60,84 74,77 88,84" fill="#5EEAD4" />
      <polygon points="132,124 122,119 122,108 132,113" fill="#0F172A" />
      <polygon points="132,124 142,119 142,108 132,113" fill="#1E293B" />
      <polygon points="132,113 122,108 132,103 142,108" fill="#475569" />
      <polygon points="104,64 95,59 95,49 104,54" fill="#BE185D" />
      <polygon points="104,64 113,59 113,49 104,54" fill="#EC4899" />
      <polygon points="104,54 95,49 104,44 113,49" fill="#F9A8D4" />
      <circle cx="176" cy="30" r="24" fill="none" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="176" cy="30" r="14" fill="rgba(236, 72, 153, 0.12)" stroke="#EC4899" strokeWidth="1.2" />
      <ellipse cx="176" cy="84" rx="8" ry="3.5" fill="#0F172A" opacity="0.25" />
      <rect x="172" y="42" width="8" height="24" rx="3" fill="#0F172A" />
      <line x1="174" y1="65" x2="173" y2="83" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <line x1="178" y1="65" x2="179" y2="83" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="176" cy="34" r="5" fill="#1E293B" />
    </svg>
  );
}
