import type { CatalogItem, PortfolioProject } from '../data/studioData';

type ArtworkVariant = CatalogItem['artwork'] | PortfolioProject['artwork'];

interface VectorArtworkProps {
  variant: ArtworkVariant;
  className?: string;
}

export function VectorArtwork({ variant, className = 'w-full h-full' }: VectorArtworkProps) {
  switch (variant) {
    case 'miniapp-shop':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="g-shop-bg" x1="0" y1="0" x2="280" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E1726" />
              <stop offset="100%" stopColor="#0B131E" />
            </linearGradient>
            <linearGradient id="g-shop-accent" x1="62" y1="20" x2="218" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          <rect width="280" height="132" rx="14" fill="url(#g-shop-bg)" />
          <circle cx="235" cy="24" r="56" fill="#0EA5E9" fillOpacity="0.14" />
          <circle cx="48" cy="116" r="52" fill="#10B981" fillOpacity="0.11" />
          {/* Phone frame */}
          <rect x="86" y="14" width="108" height="106" rx="18" fill="#111A2B" stroke="rgba(148,163,184,0.28)" strokeWidth="1.2" />
          <rect x="124" y="21" width="32" height="4" rx="2" fill="rgba(148,163,184,0.35)" />
          {/* Mini product cards inside phone */}
          <rect x="96" y="34" width="41" height="44" rx="8" fill="#18243A" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
          <rect x="103" y="42" width="27" height="15" rx="4" fill="url(#g-shop-accent)" fillOpacity="0.32" />
          <rect x="103" y="62" width="20" height="4" rx="2" fill="#E2E8F0" fillOpacity="0.8" />
          <rect x="103" y="69" width="14" height="3.5" rx="1.75" fill="#38BDF8" />
          <rect x="143" y="34" width="41" height="44" rx="8" fill="#18243A" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <rect x="150" y="42" width="27" height="15" rx="4" fill="#34D399" fillOpacity="0.25" />
          <rect x="150" y="62" width="22" height="4" rx="2" fill="#E2E8F0" fillOpacity="0.7" />
          <rect x="150" y="69" width="16" height="3.5" rx="1.75" fill="#34D399" />
          {/* Checkout bar */}
          <rect x="96" y="86" width="88" height="22" rx="8" fill="url(#g-shop-accent)" />
          <rect x="115" y="95" width="50" height="4" rx="2" fill="#06121C" fillOpacity="0.85" />
          {/* Floating badge */}
          <rect x="180" y="24" width="66" height="24" rx="12" fill="#0F1B2D" stroke="rgba(52,211,153,0.45)" />
          <circle cx="193" cy="36" r="4" fill="#34D399" />
          <rect x="202" y="34" width="33" height="4" rx="2" fill="#CBD5E1" />
        </svg>
      );

    case 'lead-bot':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0D1524" />
          <circle cx="52" cy="26" r="56" fill="#38BDF8" fillOpacity="0.14" />
          <circle cx="240" cy="108" r="50" fill="#10B981" fillOpacity="0.12" />
          {/* Chat bubbles */}
          <rect x="34" y="22" width="136" height="28" rx="11" fill="#162238" stroke="rgba(255,255,255,0.12)" />
          <rect x="46" y="31" width="76" height="4.5" rx="2.25" fill="#E2E8F0" fillOpacity="0.85" />
          <rect x="46" y="39" width="48" height="3.5" rx="1.75" fill="#94A3B8" fillOpacity="0.6" />

          <rect x="112" y="58" width="134" height="30" rx="11" fill="#0E2C3E" stroke="rgba(56,189,248,0.45)" />
          <rect x="124" y="68" width="84" height="4.5" rx="2.25" fill="#7DD3FC" />
          <rect x="124" y="76" width="54" height="3.5" rx="1.75" fill="#34D399" fillOpacity="0.9" />

          {/* Action keyboard chips */}
          <rect x="34" y="97" width="98" height="20" rx="7" fill="#162238" stroke="rgba(56,189,248,0.35)" />
          <rect x="52" y="105" width="62" height="4" rx="2" fill="#38BDF8" />
          <rect x="140" y="97" width="106" height="20" rx="7" fill="#122B29" stroke="rgba(52,211,153,0.4)" />
          <rect x="160" y="105" width="66" height="4" rx="2" fill="#34D399" />
        </svg>
      );

    case 'ai-bot':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0D1422" />
          <circle cx="140" cy="66" r="62" fill="#0EA5E9" fillOpacity="0.13" />
          {/* Neural nodes */}
          <path d="M56 40L140 66L224 38" stroke="rgba(56,189,248,0.38)" strokeWidth="1.4" />
          <path d="M56 92L140 66L224 94" stroke="rgba(52,211,153,0.38)" strokeWidth="1.4" />
          <path d="M56 40L56 92M224 38L224 94" stroke="rgba(148,163,184,0.22)" strokeWidth="1.1" strokeDasharray="3 3" />

          <circle cx="56" cy="40" r="10" fill="#132238" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="56" cy="92" r="10" fill="#112729" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="224" cy="38" r="10" fill="#132238" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="224" cy="94" r="10" fill="#112729" stroke="#34D399" strokeWidth="1.5" />

          {/* Center core */}
          <rect x="114" y="40" width="52" height="52" rx="16" fill="#101D30" stroke="rgba(56,189,248,0.6)" strokeWidth="1.5" />
          <path
            d="M140 50L144 62L156 66L144 70L140 82L136 70L124 66L136 62L140 50Z"
            fill="#38BDF8"
            fillOpacity="0.9"
          />
          <circle cx="152" cy="54" r="2.5" fill="#34D399" />
        </svg>
      );

    case 'booking-app':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0D1524" />
          <circle cx="224" cy="24" r="56" fill="#10B981" fillOpacity="0.14" />
          <rect x="42" y="18" width="196" height="96" rx="14" fill="#121C2E" stroke="rgba(255,255,255,0.12)" />
          {/* Header */}
          <rect x="58" y="30" width="68" height="6" rx="3" fill="#E2E8F0" fillOpacity="0.85" />
          <rect x="184" y="28" width="38" height="10" rx="5" fill="#0E2C3E" stroke="rgba(56,189,248,0.45)" />
          {/* Calendar slots */}
          {[0, 1, 2, 3].map((idx) => (
            <rect
              key={idx}
              x={58 + idx * 42}
              y="48"
              width="34"
              height="22"
              rx="6"
              fill={idx === 2 ? '#0EA5E9' : '#18263C'}
              fillOpacity={idx === 2 ? 0.3 : 1}
              stroke={idx === 2 ? '#38BDF8' : 'rgba(255,255,255,0.08)'}
            />
          ))}
          {[0, 1, 2].map((idx) => (
            <rect
              key={idx}
              x={58 + idx * 56}
              y="80"
              width="48"
              height="20"
              rx="6"
              fill={idx === 1 ? '#10B981' : '#18263C'}
              fillOpacity={idx === 1 ? 0.25 : 1}
              stroke={idx === 1 ? '#34D399' : 'rgba(255,255,255,0.08)'}
            />
          ))}
        </svg>
      );

    case 'data-script':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0B1320" />
          <circle cx="48" cy="108" r="54" fill="#38BDF8" fillOpacity="0.14" />
          {/* Terminal card */}
          <rect x="34" y="18" width="212" height="96" rx="12" fill="#0F1828" stroke="rgba(255,255,255,0.12)" />
          <circle cx="48" cy="30" r="3" fill="#475569" />
          <circle cx="59" cy="30" r="3" fill="#475569" />
          <circle cx="70" cy="30" r="3" fill="#34D399" />
          <line x1="34" y1="40" x2="246" y2="40" stroke="rgba(255,255,255,0.08)" />
          {/* Code / pipeline bars */}
          <rect x="48" y="52" width="44" height="5" rx="2.5" fill="#38BDF8" />
          <rect x="98" y="52" width="84" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.65" />
          <rect x="48" y="66" width="66" height="5" rx="2.5" fill="#34D399" />
          <rect x="120" y="66" width="60" height="5" rx="2.5" fill="#64748B" fillOpacity="0.65" />
          <rect x="48" y="80" width="32" height="5" rx="2.5" fill="#38BDF8" fillOpacity="0.7" />
          <rect x="86" y="80" width="112" height="5" rx="2.5" fill="#E2E8F0" fillOpacity="0.75" />
          {/* Progress indicator */}
          <rect x="48" y="95" width="184" height="6" rx="3" fill="#1E293B" />
          <rect x="48" y="95" width="142" height="6" rx="3" fill="#34D399" />
        </svg>
      );

    case 'vps-server':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0B1320" />
          <circle cx="232" cy="66" r="56" fill="#10B981" fillOpacity="0.14" />
          {/* Server blades */}
          <rect x="44" y="22" width="192" height="24" rx="8" fill="#131E31" stroke="rgba(52,211,153,0.4)" />
          <circle cx="60" cy="34" r="4" fill="#34D399" />
          <rect x="74" y="32" width="70" height="4" rx="2" fill="#E2E8F0" fillOpacity="0.8" />
          <rect x="192" y="30" width="30" height="8" rx="4" fill="#34D399" fillOpacity="0.2" />

          <rect x="44" y="54" width="192" height="24" rx="8" fill="#131E31" stroke="rgba(56,189,248,0.38)" />
          <circle cx="60" cy="66" r="4" fill="#38BDF8" />
          <rect x="74" y="64" width="90" height="4" rx="2" fill="#CBD5E1" fillOpacity="0.75" />
          <rect x="192" y="62" width="30" height="8" rx="4" fill="#38BDF8" fillOpacity="0.2" />

          <rect x="44" y="86" width="192" height="24" rx="8" fill="#131E31" stroke="rgba(255,255,255,0.1)" />
          <circle cx="60" cy="98" r="4" fill="#34D399" />
          <rect x="74" y="96" width="54" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <path d="M180 101L192 94L204 99L220 91" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'glyph-master':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0B121F" />
          {/* Precision grid */}
          <g stroke="rgba(148,163,184,0.12)" strokeWidth="1">
            <line x1="40" y1="0" x2="40" y2="132" />
            <line x1="80" y1="0" x2="80" y2="132" />
            <line x1="120" y1="0" x2="120" y2="132" />
            <line x1="160" y1="0" x2="160" y2="132" />
            <line x1="200" y1="0" x2="200" y2="132" />
            <line x1="240" y1="0" x2="240" y2="132" />
            <line x1="0" y1="33" x2="280" y2="33" />
            <line x1="0" y1="66" x2="280" y2="66" />
            <line x1="0" y1="99" x2="280" y2="99" />
          </g>
          {/* Baseline */}
          <line x1="24" y1="99" x2="256" y2="99" stroke="rgba(56,189,248,0.45)" strokeDasharray="4 4" />
          {/* Bezier letter A glyph */}
          <path
            d="M72 99L102 28H116L146 99H131L124 81H94L87 99H72ZM99 69H119L109 44L99 69Z"
            fill="#38BDF8"
            fillOpacity="0.22"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Control handles */}
          <line x1="102" y1="28" x2="72" y2="28" stroke="#34D399" strokeWidth="1.2" />
          <circle cx="72" cy="28" r="3" fill="#34D399" />
          <rect x="99" y="25" width="6" height="6" rx="1" fill="#F8FAFC" stroke="#38BDF8" />
          <rect x="143" y="96" width="6" height="6" rx="1" fill="#F8FAFC" stroke="#38BDF8" />
          {/* Export pills */}
          <rect x="168" y="34" width="84" height="22" rx="7" fill="#131F33" stroke="rgba(56,189,248,0.35)" />
          <text x="184" y="49" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono, monospace">TTF · OTF</text>
          <rect x="168" y="64" width="84" height="22" rx="7" fill="#112826" stroke="rgba(52,211,153,0.4)" />
          <text x="183" y="79" fill="#34D399" fontSize="10" fontFamily="JetBrains Mono, monospace">WOFF2 ZIP</text>
        </svg>
      );

    case 'aura-studio':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0B121E" />
          <circle cx="76" cy="40" r="64" fill="#38BDF8" fillOpacity="0.16" />
          <circle cx="218" cy="96" r="58" fill="#34D399" fillOpacity="0.16" />
          {/* Palette swatches */}
          <rect x="28" y="24" width="52" height="84" rx="11" fill="#0F1B2E" stroke="rgba(56,189,248,0.45)" />
          <rect x="35" y="31" width="38" height="44" rx="7" fill="#38BDF8" />
          <rect x="36" y="84" width="30" height="4" rx="2" fill="#CBD5E1" />
          <rect x="36" y="92" width="22" height="3.5" rx="1.75" fill="#64748B" />

          <rect x="90" y="24" width="52" height="84" rx="11" fill="#0F2422" stroke="rgba(52,211,153,0.45)" />
          <rect x="97" y="31" width="38" height="44" rx="7" fill="#34D399" />
          <rect x="98" y="84" width="30" height="4" rx="2" fill="#CBD5E1" />
          <rect x="98" y="92" width="24" height="3.5" rx="1.75" fill="#64748B" />

          {/* Typography & prompt preview card */}
          <rect x="154" y="24" width="98" height="84" rx="11" fill="#131D2E" stroke="rgba(255,255,255,0.12)" />
          <text x="168" y="54" fill="#F8FAFC" fontSize="22" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Aa</text>
          <rect x="168" y="66" width="68" height="4.5" rx="2.25" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="168" y="76" width="52" height="4" rx="2" fill="#64748B" fillOpacity="0.65" />
          <rect x="168" y="88" width="66" height="10" rx="5" fill="#38BDF8" fillOpacity="0.22" stroke="rgba(56,189,248,0.4)" />
        </svg>
      );

    case 'yabl1ch-voice':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#0A101B" />
          <circle cx="140" cy="66" r="68" fill="#10B981" fillOpacity="0.1" />
          {/* Equalizer container */}
          <rect x="26" y="18" width="228" height="96" rx="12" fill="#111927" stroke="rgba(255,255,255,0.11)" />
          {/* 10-band EQ bars */}
          {[28, 44, 58, 40, 62, 52, 34, 48, 56, 30].map((h, i) => {
            const x = 42 + i * 19.5;
            const y = 96 - h;
            const isCyan = i < 5;
            return (
              <g key={i}>
                <rect x={x} y="30" width="10" height="66" rx="5" fill="#1C273B" />
                <rect
                  x={x}
                  y={y}
                  width="10"
                  height={h}
                  rx="5"
                  fill={isCyan ? '#38BDF8' : '#34D399'}
                  fillOpacity="0.88"
                />
              </g>
            );
          })}
          {/* Latency pill */}
          <rect x="174" y="24" width="68" height="18" rx="9" fill="#0E2825" stroke="rgba(52,211,153,0.45)" />
          <text x="187" y="36" fill="#34D399" fontSize="9.5" fontFamily="JetBrains Mono, monospace">21 ms</text>
        </svg>
      );
  }
}
