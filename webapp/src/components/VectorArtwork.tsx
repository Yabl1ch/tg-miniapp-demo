import type { CatalogItem } from '../data/studioData';

interface VectorArtworkProps {
  variant: CatalogItem['artwork'];
  className?: string;
}

export function VectorArtwork({ variant, className = 'w-full h-full' }: VectorArtworkProps) {
  switch (variant) {
    case 'miniapp-shop':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="g-shop-bg" x1="0" y1="0" x2="280" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#081610" />
              <stop offset="100%" stopColor="#0B1E16" />
            </linearGradient>
            <linearGradient id="g-shop-accent" x1="62" y1="20" x2="218" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
          </defs>
          <rect width="280" height="132" rx="14" fill="url(#g-shop-bg)" />
          <circle cx="235" cy="24" r="56" fill="#4ADE80" fillOpacity="0.14" />
          <circle cx="48" cy="116" r="52" fill="#22C55E" fillOpacity="0.11" />
          {/* Phone frame */}
          <rect x="86" y="14" width="108" height="106" rx="18" fill="#0B1D15" stroke="rgba(134,239,172,0.28)" strokeWidth="1.2" />
          <rect x="124" y="21" width="32" height="4" rx="2" fill="rgba(134,239,172,0.34)" />
          {/* Mini product cards inside phone */}
          <rect x="96" y="34" width="41" height="44" rx="8" fill="#10271D" stroke="rgba(74,222,128,0.42)" strokeWidth="1" />
          <rect x="103" y="42" width="27" height="15" rx="4" fill="url(#g-shop-accent)" fillOpacity="0.32" />
          <rect x="103" y="62" width="20" height="4" rx="2" fill="#ECFDF5" fillOpacity="0.82" />
          <rect x="103" y="69" width="14" height="3.5" rx="1.75" fill="#4ADE80" />
          <rect x="143" y="34" width="41" height="44" rx="8" fill="#10271D" stroke="rgba(134,239,172,0.16)" strokeWidth="1" />
          <rect x="150" y="42" width="27" height="15" rx="4" fill="#86EFAC" fillOpacity="0.22" />
          <rect x="150" y="62" width="22" height="4" rx="2" fill="#ECFDF5" fillOpacity="0.72" />
          <rect x="150" y="69" width="16" height="3.5" rx="1.75" fill="#86EFAC" />
          {/* Checkout bar */}
          <rect x="96" y="86" width="88" height="22" rx="8" fill="url(#g-shop-accent)" />
          <rect x="115" y="95" width="50" height="4" rx="2" fill="#052014" fillOpacity="0.85" />
          {/* Floating status badge */}
          <rect x="180" y="24" width="66" height="24" rx="12" fill="#0A1B14" stroke="rgba(74,222,128,0.46)" />
          <circle cx="193" cy="36" r="4" fill="#4ADE80" />
          <rect x="202" y="34" width="33" height="4" rx="2" fill="#B7E4CE" />
        </svg>
      );

    case 'lead-bot':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#08150F" />
          <circle cx="52" cy="26" r="56" fill="#4ADE80" fillOpacity="0.14" />
          <circle cx="240" cy="108" r="50" fill="#22C55E" fillOpacity="0.12" />
          {/* Chat bubbles */}
          <rect x="34" y="22" width="136" height="28" rx="11" fill="#10261C" stroke="rgba(134,239,172,0.18)" />
          <rect x="46" y="31" width="76" height="4.5" rx="2.25" fill="#ECFDF5" fillOpacity="0.85" />
          <rect x="46" y="39" width="48" height="3.5" rx="1.75" fill="#78B898" fillOpacity="0.72" />

          <rect x="112" y="58" width="134" height="30" rx="11" fill="#0E2C1F" stroke="rgba(74,222,128,0.46)" />
          <rect x="124" y="68" width="84" height="4.5" rx="2.25" fill="#86EFAC" />
          <rect x="124" y="76" width="54" height="3.5" rx="1.75" fill="#4ADE80" fillOpacity="0.9" />

          {/* Action keyboard chips */}
          <rect x="34" y="97" width="98" height="20" rx="7" fill="#10261C" stroke="rgba(74,222,128,0.36)" />
          <rect x="52" y="105" width="62" height="4" rx="2" fill="#4ADE80" />
          <rect x="140" y="97" width="106" height="20" rx="7" fill="#0E2C1E" stroke="rgba(134,239,172,0.4)" />
          <rect x="160" y="105" width="66" height="4" rx="2" fill="#A7F3D0" />
        </svg>
      );

    case 'ai-bot':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#08150F" />
          <circle cx="140" cy="66" r="62" fill="#4ADE80" fillOpacity="0.12" />
          {/* Neural nodes */}
          <path d="M56 40L140 66L224 38" stroke="rgba(74,222,128,0.4)" strokeWidth="1.4" />
          <path d="M56 92L140 66L224 94" stroke="rgba(134,239,172,0.34)" strokeWidth="1.4" />
          <path d="M56 40L56 92M224 38L224 94" stroke="rgba(134,239,172,0.2)" strokeWidth="1.1" strokeDasharray="3 3" />

          <circle cx="56" cy="40" r="10" fill="#0E251B" stroke="#4ADE80" strokeWidth="1.5" />
          <circle cx="56" cy="92" r="10" fill="#0C2118" stroke="#86EFAC" strokeWidth="1.5" />
          <circle cx="224" cy="38" r="10" fill="#0E251B" stroke="#4ADE80" strokeWidth="1.5" />
          <circle cx="224" cy="94" r="10" fill="#0C2118" stroke="#86EFAC" strokeWidth="1.5" />

          {/* Center core */}
          <rect x="114" y="40" width="52" height="52" rx="16" fill="#0B2218" stroke="rgba(74,222,128,0.62)" strokeWidth="1.5" />
          <path
            d="M140 50L144 62L156 66L144 70L140 82L136 70L124 66L136 62L140 50Z"
            fill="#4ADE80"
            fillOpacity="0.92"
          />
          <circle cx="152" cy="54" r="2.5" fill="#A7F3D0" />
        </svg>
      );

    case 'booking-app':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#08150F" />
          <circle cx="224" cy="24" r="56" fill="#22C55E" fillOpacity="0.14" />
          <rect x="42" y="18" width="196" height="96" rx="14" fill="#0D2018" stroke="rgba(134,239,172,0.18)" />
          {/* Header */}
          <rect x="58" y="30" width="68" height="6" rx="3" fill="#ECFDF5" fillOpacity="0.85" />
          <rect x="184" y="28" width="38" height="10" rx="5" fill="#0F2D20" stroke="rgba(74,222,128,0.48)" />
          {/* Calendar slots */}
          {[0, 1, 2, 3].map((idx) => (
            <rect
              key={idx}
              x={58 + idx * 42}
              y="48"
              width="34"
              height="22"
              rx="6"
              fill={idx === 2 ? '#4ADE80' : '#12291F'}
              fillOpacity={idx === 2 ? 0.28 : 1}
              stroke={idx === 2 ? '#4ADE80' : 'rgba(134,239,172,0.12)'}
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
              fill={idx === 1 ? '#22C55E' : '#12291F'}
              fillOpacity={idx === 1 ? 0.25 : 1}
              stroke={idx === 1 ? '#86EFAC' : 'rgba(134,239,172,0.12)'}
            />
          ))}
        </svg>
      );

    case 'data-script':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#07130E" />
          <circle cx="48" cy="108" r="54" fill="#4ADE80" fillOpacity="0.14" />
          {/* Terminal card */}
          <rect x="34" y="18" width="212" height="96" rx="12" fill="#0B1C15" stroke="rgba(134,239,172,0.18)" />
          <circle cx="48" cy="30" r="3" fill="#2A4D3E" />
          <circle cx="59" cy="30" r="3" fill="#2A4D3E" />
          <circle cx="70" cy="30" r="3" fill="#4ADE80" />
          <line x1="34" y1="40" x2="246" y2="40" stroke="rgba(134,239,172,0.12)" />
          {/* Pipeline bars */}
          <rect x="48" y="52" width="44" height="5" rx="2.5" fill="#4ADE80" />
          <rect x="98" y="52" width="84" height="5" rx="2.5" fill="#78B898" fillOpacity="0.65" />
          <rect x="48" y="66" width="66" height="5" rx="2.5" fill="#86EFAC" />
          <rect x="120" y="66" width="60" height="5" rx="2.5" fill="#4B7C65" fillOpacity="0.7" />
          <rect x="48" y="80" width="32" height="5" rx="2.5" fill="#4ADE80" fillOpacity="0.72" />
          <rect x="86" y="80" width="112" height="5" rx="2.5" fill="#ECFDF5" fillOpacity="0.75" />
          {/* Progress indicator */}
          <rect x="48" y="95" width="184" height="6" rx="3" fill="#132D22" />
          <rect x="48" y="95" width="142" height="6" rx="3" fill="#4ADE80" />
        </svg>
      );

    case 'vps-server':
      return (
        <svg viewBox="0 0 280 132" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="132" rx="14" fill="#07130E" />
          <circle cx="232" cy="66" r="56" fill="#22C55E" fillOpacity="0.14" />
          {/* Server blades */}
          <rect x="44" y="22" width="192" height="24" rx="8" fill="#0D2118" stroke="rgba(74,222,128,0.44)" />
          <circle cx="60" cy="34" r="4" fill="#4ADE80" />
          <rect x="74" y="32" width="70" height="4" rx="2" fill="#ECFDF5" fillOpacity="0.82" />
          <rect x="192" y="30" width="30" height="8" rx="4" fill="#4ADE80" fillOpacity="0.2" />

          <rect x="44" y="54" width="192" height="24" rx="8" fill="#0D2118" stroke="rgba(134,239,172,0.34)" />
          <circle cx="60" cy="66" r="4" fill="#86EFAC" />
          <rect x="74" y="64" width="90" height="4" rx="2" fill="#B7E4CE" fillOpacity="0.75" />
          <rect x="192" y="62" width="30" height="8" rx="4" fill="#86EFAC" fillOpacity="0.2" />

          <rect x="44" y="86" width="192" height="24" rx="8" fill="#0D2118" stroke="rgba(134,239,172,0.16)" />
          <circle cx="60" cy="98" r="4" fill="#4ADE80" />
          <rect x="74" y="96" width="54" height="4" rx="2" fill="#78B898" fillOpacity="0.7" />
          <path d="M180 101L192 94L204 99L220 91" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
