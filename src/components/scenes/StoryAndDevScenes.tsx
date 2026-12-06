import React from 'react';

export type StoryDevSceneId =
  | 'web-bespoke'
  | 'web-corporate'
  | 'web-ecommerce'
  | 'web-webapp'
  | 'web-custom-software'
  | 'web-saas'
  | 'web-mobile'
  | 'web-uiux'
  | 'web-maintenance';

interface SceneProps {
  scene: StoryDevSceneId;
  alt: string;
  className?: string;
}

/** Dramatic comic-book radial speed-line burst centered at (cx, cy) */
function ComicSpeedBurst({
  cx = 240,
  cy = 135,
  color = '#FFFFFF',
  opacity = 0.22,
}: {
  cx?: number;
  cy?: number;
  color?: string;
  opacity?: number;
}) {
  const rays = [
    0, 15, 30, 46, 62, 78, 94, 110, 126, 142, 158, 174, 190, 206, 222, 238, 254, 270, 286, 302, 318, 336, 350,
  ];
  return (
    <g opacity={opacity}>
      {rays.map((deg, idx) => {
        const rad1 = ((deg - (idx % 2 === 0 ? 3.2 : 1.8)) * Math.PI) / 180;
        const rad2 = ((deg + (idx % 2 === 0 ? 3.2 : 1.8)) * Math.PI) / 180;
        const r = 360;
        const x1 = cx + Math.cos(rad1) * r;
        const y1 = cy + Math.sin(rad1) * r;
        const x2 = cx + Math.cos(rad2) * r;
        const y2 = cy + Math.sin(rad2) * r;
        return <polygon key={deg} points={`${cx},${cy} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`} fill={color} />;
      })}
    </g>
  );
}

/** Bold inked comic skyline along the lower horizon */
function ComicSkyline({ fill = '#071440', glow = '#2BD4FF', yOffset = 0 }: { fill?: string; glow?: string; yOffset?: number }) {
  return (
    <g transform={`translate(0, ${yOffset})`}>
      <path
        d="M0 270 V188 H28 V152 H56 V182 H74 V134 H112 V176 H134 V156 H164 V200 H316 V158 H346 V132 H380 V174 H404 V142 H442 V186 H480 V270 Z"
        fill={fill}
        stroke="#040A24"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <g fill={glow} opacity="0.72">
        <rect x="82" y="146" width="8" height="5" />
        <rect x="96" y="146" width="8" height="5" />
        <rect x="82" y="158" width="8" height="5" />
        <rect x="96" y="158" width="8" height="5" />
        <rect x="352" y="144" width="9" height="5" />
        <rect x="366" y="144" width="9" height="5" />
        <rect x="352" y="156" width="9" height="5" />
        <rect x="412" y="154" width="8" height="5" />
        <rect x="426" y="154" width="8" height="5" />
        <rect x="412" y="166" width="8" height="5" />
      </g>
    </g>
  );
}

/** Cel-shaded comic developer character (bearded engineer in dark navy tech hoodie) */
function ComicEngineer({ x = 92, y = 132, scale = 1, flip = false }: { x?: number; y?: number; scale?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* Torso / Tech Hoodie */}
      <path
        d="M-56 138 C-56 78 -36 52 0 52 C36 52 56 78 56 138 Z"
        fill="#14296B"
        stroke="#040A24"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Orange Comic Rim Highlight */}
      <path d="M-46 134 C-44 86 -28 62 -6 58" stroke="#FF8533" strokeWidth="4" strokeLinecap="round" />
      {/* Hoodie Collar & Strings */}
      <path d="M-22 54 L0 74 L22 54" fill="#0B1742" stroke="#040A24" strokeWidth="3.5" strokeLinejoin="round" />
      <line x1="-10" y1="68" x2="-12" y2="96" stroke="#2BD4FF" strokeWidth="3" strokeLinecap="round" />
      <line x1="10" y1="68" x2="12" y2="96" stroke="#2BD4FF" strokeWidth="3" strokeLinecap="round" />
      {/* Code Emblem on Hoodie */}
      <text x="0" y="114" textAnchor="middle" fill="#2BD4FF" fontFamily="monospace" fontSize="16" fontWeight="900">&lt;/&gt;</text>
      {/* Headphones Around Neck */}
      <path d="M-28 50 C-30 68 30 68 28 50" stroke="#CBD5E1" strokeWidth="5.5" fill="none" />
      <rect x="-34" y="42" width="13" height="20" rx="5" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
      <rect x="21" y="42" width="13" height="20" rx="5" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
      {/* Neck */}
      <rect x="-11" y="34" width="22" height="20" fill="#E39B6D" stroke="#040A24" strokeWidth="3" />
      {/* Head */}
      <path
        d="M-27 -8 C-27 -38 27 -38 27 -8 C27 20 17 38 0 38 C-17 38 -27 20 -27 -8 Z"
        fill="#F4B284"
        stroke="#040A24"
        strokeWidth="3.5"
      />
      {/* Stylised Hair */}
      <path
        d="M-30 -6 C-34 -34 -12 -52 14 -46 C34 -42 36 -18 28 -4 C24 -22 8 -26 -10 -22 C-20 -20 -24 -12 -30 -6 Z"
        fill="#0A1026"
        stroke="#040A24"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Beard */}
      <path d="M-24 6 C-22 30 -10 40 0 40 C10 40 22 30 24 6 C14 16 -14 16 -24 6 Z" fill="#0E1530" stroke="#040A24" strokeWidth="2.5" />
      {/* Confident Smile */}
      <path d="M-9 20 Q0 27 10 20" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Comic Glasses */}
      <rect x="-22" y="-10" width="19" height="13" rx="4" fill="#2BD4FF" fillOpacity="0.28" stroke="#040A24" strokeWidth="3" />
      <rect x="3" y="-10" width="19" height="13" rx="4" fill="#2BD4FF" fillOpacity="0.28" stroke="#040A24" strokeWidth="3" />
      <line x1="-3" y1="-4" x2="3" y2="-4" stroke="#040A24" strokeWidth="3" />
      <circle cx="-12" cy="-4" r="2.8" fill="#040A24" />
      <circle cx="12" cy="-4" r="2.8" fill="#040A24" />
    </g>
  );
}

/** Cel-shaded female comic strategist / designer character */
function ComicDesigner({ x = 384, y = 136, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Flowing Comic Hair Back */}
      <path
        d="M-34 -12 C-42 26 -44 68 -24 84 L30 82 C44 62 42 18 32 -12 C24 -44 -26 -46 -34 -12 Z"
        fill="#0D1433"
        stroke="#040A24"
        strokeWidth="3.5"
      />
      {/* Jacket & Top */}
      <path
        d="M-50 134 C-48 76 -30 52 0 52 C30 52 48 76 50 134 Z"
        fill="#FF8C1A"
        stroke="#040A24"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <polygon points="-14,54 0,104 14,54" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
      {/* Neck & Head */}
      <rect x="-9" y="34" width="18" height="20" fill="#F2AE80" stroke="#040A24" strokeWidth="3" />
      <path
        d="M-24 -8 C-24 -34 24 -34 24 -8 C24 18 14 34 0 34 C-14 34 -24 18 -24 -8 Z"
        fill="#F8BE95"
        stroke="#040A24"
        strokeWidth="3.5"
      />
      {/* Hair Bangs */}
      <path d="M-26 -8 C-16 -34 16 -34 26 -6 C12 -20 -6 -20 -26 -8 Z" fill="#0D1433" stroke="#040A24" strokeWidth="2.5" />
      {/* Expressive Eyes & Smile */}
      <circle cx="-9" cy="-2" r="3" fill="#040A24" />
      <circle cx="9" cy="-2" r="3" fill="#040A24" />
      <path d="M-15 -10 Q-9 -14 -4 -10 M4 -10 Q9 -14 15 -10" stroke="#040A24" strokeWidth="2.2" fill="none" />
      <path d="M-8 14 Q0 21 8 14" stroke="#040A24" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** Mini Lobryx Orange Lobster Mascot with brass goggles & silver headphones */
function ComicMascotMini({ x = 84, y = 148, scale = 0.92 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Antennae */}
      <path d="M-12 -36 C-34 -74 -58 -68 -66 -46" stroke="#FF6B00" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M-12 -36 C-34 -74 -58 -68 -66 -46" stroke="#040A24" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M12 -36 C34 -74 58 -68 66 -46" stroke="#FF6B00" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      {/* Dark Navy Tech Hoodie */}
      <path d="M-46 122 C-44 68 -28 46 0 46 C28 46 44 68 46 122 Z" fill="#0D1E57" stroke="#040A24" strokeWidth="4" />
      <path d="M-16 48 L0 72 L16 48" fill="#1C3A8A" stroke="#040A24" strokeWidth="3" />
      {/* Silver Headphones Around Neck */}
      <rect x="-32" y="38" width="13" height="20" rx="5" fill="#E2E8F0" stroke="#040A24" strokeWidth="3" />
      <rect x="19" y="38" width="13" height="20" rx="5" fill="#E2E8F0" stroke="#040A24" strokeWidth="3" />
      {/* Lobster Head */}
      <ellipse cx="0" cy="4" rx="34" ry="36" fill="#FF7315" stroke="#040A24" strokeWidth="4" />
      <ellipse cx="0" cy="14" rx="22" ry="18" fill="#FFB057" />
      {/* Big Comic Eyes */}
      <ellipse cx="-12" cy="-2" rx="8" ry="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
      <ellipse cx="12" cy="-2" rx="8" ry="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
      <circle cx="-10" cy="-1" r="4" fill="#040A24" />
      <circle cx="14" cy="-1" r="4" fill="#040A24" />
      <circle cx="-12" cy="-3" r="1.5" fill="#FFFFFF" />
      <circle cx="12" cy="-3" r="1.5" fill="#FFFFFF" />
      {/* Friendly Grin */}
      <path d="M-15 16 Q0 30 16 16 Z" fill="#040A24" stroke="#040A24" strokeWidth="2" />
      <path d="M-11 17 H11" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      {/* Brass Tech Goggles on Forehead */}
      <rect x="-31" y="-32" width="62" height="16" rx="8" fill="#8C5214" stroke="#040A24" strokeWidth="3" />
      <circle cx="-14" cy="-24" r="11" fill="#2BD4FF" stroke="#D99B26" strokeWidth="4" />
      <circle cx="14" cy="-24" r="11" fill="#2BD4FF" stroke="#D99B26" strokeWidth="4" />
      <circle cx="-14" cy="-24" r="13" fill="none" stroke="#040A24" strokeWidth="2.5" />
      <circle cx="14" cy="-24" r="13" fill="none" stroke="#040A24" strokeWidth="2.5" />
      {/* Raised Thumbs-Up Claw */}
      <path d="M40 58 C62 48 70 28 58 20 C48 14 38 30 34 40" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" strokeLinejoin="round" />
    </g>
  );
}

/** Crisp comic action starburst badge */
function ComicStarBurst({
  x,
  y,
  label,
  bg = '#FFD038',
  fg = '#040A24',
}: {
  x: number;
  y: number;
  label: string;
  bg?: string;
  fg?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <polygon
        points="0,-24 8,-10 24,-15 15,-2 28,8 12,11 14,24 0,14 -14,24 -12,11 -28,8 -15,-2 -24,-15 -8,-10"
        fill={bg}
        stroke="#040A24"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill={fg}
        fontFamily="Bricolage Grotesque, sans-serif"
        fontSize="10.5"
        fontWeight="900"
      >
        {label}
      </text>
    </g>
  );
}

export function StoryDevComicScene({ scene, alt, className = 'w-full h-full' }: SceneProps) {
  const uid = `sd-${scene}`;

  return (
    <svg
      viewBox="0 0 480 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={alt}
    >
      <defs>
        <pattern id={`${uid}-halftone-c`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.4" fill="#FFFFFF" fillOpacity="0.2" />
        </pattern>
        <pattern id={`${uid}-halftone-d`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#040A24" fillOpacity="0.22" />
        </pattern>
        <linearGradient id={`${uid}-cyan-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0095FF" />
          <stop offset="55%" stopColor="#0D55C4" />
          <stop offset="100%" stopColor="#081C5C" />
        </linearGradient>
        <linearGradient id={`${uid}-violet-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9B3BFF" />
          <stop offset="55%" stopColor="#4F24B8" />
          <stop offset="100%" stopColor="#141452" />
        </linearGradient>
        <linearGradient id={`${uid}-orange-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB01F" />
          <stop offset="55%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#9E2500" />
        </linearGradient>
        <linearGradient id={`${uid}-teal-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1CE8FF" />
          <stop offset="55%" stopColor="#0082C8" />
          <stop offset="100%" stopColor="#071C54" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD23F" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      {/* 1. BESPOKE WEBSITE DEVELOPMENT — Comic Laptop Hero + Skyline + Mascot */}
      {scene === 'web-bespoke' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan-sky)`} />
          <ComicSpeedBurst cx={280} cy={125} color="#7CE7FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-c)`} />
          <ComicSkyline fill="#081A52" glow="#2BD4FF" />
          {/* Tilted Comic Studio Laptop */}
          <g transform="translate(178, 36) rotate(-5)">
            <rect width="244" height="156" rx="14" fill="#0B194D" stroke="#040A24" strokeWidth="5" />
            <rect x="12" y="12" width="220" height="132" rx="8" fill="#1D4ED8" stroke="#2BD4FF" strokeWidth="3" />
            <rect x="24" y="24" width="110" height="58" rx="6" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="3" />
            <text x="79" y="61" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="24" fontWeight="900">&lt;/&gt;</text>
            <rect x="144" y="24" width="76" height="106" rx="6" fill="#09153D" stroke="#2BD4FF" strokeWidth="2.5" />
            <path d="M156 44 H206 M156 60 H198 M156 76 H208 M156 92 H188" stroke="#2BD4FF" strokeWidth="4" strokeLinecap="round" />
            <rect x="24" y="92" width="110" height="38" rx="6" fill="#09153D" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="34" y="104" width="66" height="14" rx="4" fill="#FF6B00" />
            {/* Laptop Keyboard Base */}
            <polygon points="-24,158 268,158 286,184 -42,184" fill="#E2E8F0" stroke="#040A24" strokeWidth="4.5" strokeLinejoin="round" />
            <line x1="76" y1="172" x2="168" y2="172" stroke="#040A24" strokeWidth="4" strokeLinecap="round" />
          </g>
          <ComicMascotMini x={94} y={160} scale={0.95} />
          <ComicStarBurst x={428} y={54} label="CUSTOM" bg="#FFD038" />
        </g>
      )}

      {/* 2. BUSINESS & CORPORATE WEBSITES — Dramatic Glass Towers + Executive Presentation */}
      {scene === 'web-corporate' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange-sky)`} />
          <ComicSpeedBurst cx={210} cy={130} color="#FFE08A" opacity={0.35} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-d)`} />
          {/* Dramatic Perspective Corporate Towers */}
          <polygon points="18,270 18,74 114,32 114,270" fill="#0D2166" stroke="#040A24" strokeWidth="4.5" strokeLinejoin="round" />
          <polygon points="114,32 162,56 162,270 114,270" fill="#07123D" stroke="#040A24" strokeWidth="4.5" strokeLinejoin="round" />
          <g fill="#2BD4FF">
            <rect x="34" y="88" width="62" height="10" rx="2" />
            <rect x="34" y="112" width="62" height="10" rx="2" />
            <rect x="34" y="136" width="62" height="10" rx="2" />
            <rect x="34" y="160" width="62" height="10" rx="2" />
            <rect x="34" y="184" width="62" height="10" rx="2" />
          </g>
          {/* Floating Corporate Web Screen */}
          <g transform="translate(148, 44) rotate(3)">
            <rect width="226" height="148" rx="12" fill="#FFFFFF" stroke="#040A24" strokeWidth="5" />
            <rect x="0" y="0" width="226" height="30" rx="10" fill="#09153D" stroke="#040A24" strokeWidth="4" />
            <circle cx="20" cy="15" r="5" fill="#FF6B00" />
            <circle cx="36" cy="15" r="5" fill="#FFD038" />
            <circle cx="52" cy="15" r="5" fill="#2BD4FF" />
            <rect x="16" y="44" width="108" height="86" rx="8" fill="#0D2166" stroke="#040A24" strokeWidth="3" />
            <polyline points="28,112 52,88 76,98 110,62" stroke="#2BD4FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="136" y="44" width="74" height="36" rx="6" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
            <rect x="136" y="90" width="74" height="40" rx="6" fill="#E2E8F0" stroke="#040A24" strokeWidth="3" />
          </g>
          <ComicDesigner x={402} y={146} scale={0.98} />
          <ComicStarBurst x={66} y={54} label="CORP" bg="#2BD4FF" />
        </g>
      )}

      {/* 3. CUSTOM E-COMMERCE WEBSITES — Bold Comic Checkout & Flying Parcel Action */}
      {scene === 'web-ecommerce' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-violet-sky)`} />
          <ComicSpeedBurst cx={240} cy={135} color="#E0A8FF" opacity={0.28} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-c)`} />
          <ComicSkyline fill="#130E45" glow="#FF8533" />
          {/* Storefront Awning Window */}
          <g transform="translate(52, 34) rotate(-3)">
            <rect width="262" height="186" rx="14" fill="#F8FAFE" stroke="#040A24" strokeWidth="5" />
            {/* Comic Red/Orange Awning */}
            <path d="M-6 28 H268 L254 -4 H8 Z" fill="#FF6B00" stroke="#040A24" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M40 -4 L34 28 M96 -4 L94 28 M154 -4 L156 28 M212 -4 L218 28" stroke="#FFFFFF" strokeWidth="8" />
            {/* Product Stage */}
            <rect x="18" y="44" width="112" height="86" rx="8" fill="#0B194D" stroke="#040A24" strokeWidth="3.5" />
            {/* 3D Sneaker / Box Highlight */}
            <polygon points="74,56 108,72 74,88 40,72" fill="#FFD038" stroke="#040A24" strokeWidth="3" />
            <polygon points="40,72 74,88 74,118 40,102" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
            <polygon points="108,72 74,88 74,118 108,102" fill="#C2410C" stroke="#040A24" strokeWidth="3" />
            <rect x="142" y="44" width="102" height="38" rx="6" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
            <rect x="142" y="92" width="102" height="38" rx="6" fill="#E2E8F0" stroke="#040A24" strokeWidth="3" />
            <rect x="18" y="142" width="226" height="30" rx="8" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
            <text x="131" y="162" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">CHECKOUT NOW</text>
          </g>
          {/* Floating Comic Shopping Bag with Checkmark */}
          <g transform="translate(336, 72) rotate(8)">
            <path d="M26 0 C26 -28 78 -28 78 0" stroke="#FFD038" strokeWidth="7" fill="none" strokeLinecap="round" />
            <rect width="104" height="126" rx="12" fill="#2BD4FF" stroke="#040A24" strokeWidth="5" />
            <circle cx="52" cy="64" r="28" fill="#09153D" stroke="#040A24" strokeWidth="3.5" />
            <path d="M38 64 L48 74 L68 52" stroke="#FFD038" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <ComicStarBurst x={428} y={48} label="PAY!" bg="#FFD038" />
        </g>
      )}

      {/* 4. WEB APPLICATIONS — Engineer Commanding Multi-Panel Interactive Dashboard */}
      {scene === 'web-webapp' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-teal-sky)`} />
          <ComicSpeedBurst cx={260} cy={130} color="#9EF5FF" opacity={0.32} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-c)`} />
          <ComicSkyline fill="#061742" glow="#FFD038" />
          {/* Tilted Floating Holographic App Board */}
          <g transform="translate(158, 30) rotate(3)">
            <rect width="292" height="190" rx="14" fill="#09153D" stroke="#040A24" strokeWidth="5" />
            <rect x="14" y="14" width="60" height="162" rx="8" fill="#132C78" stroke="#2BD4FF" strokeWidth="2.5" />
            <rect x="24" y="28" width="40" height="12" rx="4" fill="#FF6B00" />
            <rect x="24" y="52" width="40" height="10" rx="3" fill="#2BD4FF" />
            <rect x="24" y="72" width="32" height="10" rx="3" fill="#94A3B8" />
            <rect x="24" y="92" width="38" height="10" rx="3" fill="#94A3B8" />
            {/* Kanban Cards & Live Chart */}
            <rect x="86" y="14" width="90" height="74" rx="8" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
            <path d="M100 38 H162 M100 56 H148" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
            <rect x="188" y="14" width="90" height="74" rx="8" fill="#17348A" stroke="#2BD4FF" strokeWidth="3" />
            <circle cx="233" cy="51" r="22" fill="none" stroke="#FFD038" strokeWidth="7" strokeDasharray="96 44" />
            <rect x="86" y="100" width="192" height="76" rx="8" fill="#0E215E" stroke="#2BD4FF" strokeWidth="3" />
            <polyline points="102,158 136,128 172,142 214,114 260,122" stroke="#2BD4FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="214" cy="114" r="6" fill="#FF6B00" stroke="#FFFFFF" strokeWidth="2" />
          </g>
          <ComicEngineer x={86} y={142} scale={1.02} />
          <ComicStarBurst x={428} y={222} label="LIVE!" bg="#FF6B00" fg="#FFFFFF" />
        </g>
      )}

      {/* 5. CUSTOM SOFTWARE DEVELOPMENT — Giant Glowing Engine Core & Gears */}
      {scene === 'web-custom-software' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange-sky)`} />
          <ComicSpeedBurst cx={240} cy={135} color="#FFF1B8" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-d)`} />
          <ComicSkyline fill="#1B0E38" glow="#2BD4FF" />
          {/* Heavy Inked Mechanical Core & Connected API Pods */}
          <path d="M104 92 L240 135 L376 92 M104 186 L240 135 L376 186" stroke="#040A24" strokeWidth="10" strokeLinecap="round" />
          <path d="M104 92 L240 135 L376 92 M104 186 L240 135 L376 186" stroke="#2BD4FF" strokeWidth="4.5" strokeLinecap="round" />
          {/* Central Hex Engine */}
          <polygon
            points="240,46 316,90 316,180 240,224 164,180 164,90"
            fill="#0A194D"
            stroke="#040A24"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <polygon
            points="240,72 292,102 292,168 240,198 188,168 188,102"
            fill={`url(#${uid}-gold)`}
            stroke="#040A24"
            strokeWidth="4"
          />
          <text x="240" y="144" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="26" fontWeight="900">API</text>
          {/* Left & Right System Pods */}
          <rect x="34" y="54" width="96" height="66" rx="10" fill="#F8FAFE" stroke="#040A24" strokeWidth="4.5" />
          <text x="82" y="94" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">ERP</text>
          <rect x="34" y="152" width="96" height="66" rx="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <text x="82" y="192" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">CRM</text>
          <rect x="350" y="54" width="96" height="66" rx="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <text x="398" y="94" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">DB</text>
          <rect x="350" y="152" width="96" height="66" rx="10" fill="#F8FAFE" stroke="#040A24" strokeWidth="4.5" />
          <text x="398" y="192" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">SYNC</text>
        </g>
      )}

      {/* 6. SAAS PRODUCT DEVELOPMENT — Iconic Comic Cloud Server Over Skyline */}
      {scene === 'web-saas' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan-sky)`} />
          <ComicSpeedBurst cx={240} cy={104} color="#A6F0FF" opacity={0.36} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-c)`} />
          <ComicSkyline fill="#071542" glow="#2BD4FF" />
          {/* Bold Comic Cloud */}
          <path
            d="M114 138 C82 136 80 90 116 86 C126 42 184 26 218 52 C244 20 310 26 324 68 C364 68 380 108 354 138 Z"
            fill="#56E1FF"
            stroke="#040A24"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Server Rack Inside Cloud */}
          <rect x="172" y="70" width="136" height="84" rx="10" fill="#0D2266" stroke="#040A24" strokeWidth="4.5" />
          <rect x="186" y="84" width="108" height="18" rx="4" fill="#1D4ED8" stroke="#040A24" strokeWidth="2.5" />
          <rect x="186" y="110" width="108" height="18" rx="4" fill="#1D4ED8" stroke="#040A24" strokeWidth="2.5" />
          <circle cx="278" cy="93" r="4" fill="#FFD038" />
          <circle cx="278" cy="119" r="4" fill="#2BD4FF" />
          {/* Tenant Cards Below */}
          <path d="M196 154 L96 196 M240 154 V196 M284 154 L384 196" stroke="#FFD038" strokeWidth="5" />
          <rect x="40" y="192" width="112" height="52" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4" />
          <rect x="184" y="192" width="112" height="52" rx="10" fill="#FF6B00" stroke="#040A24" strokeWidth="4" />
          <rect x="328" y="192" width="112" height="52" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4" />
          <text x="96" y="224" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">TENANT A</text>
          <text x="240" y="224" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">SAAS CORE</text>
          <text x="384" y="224" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">TENANT B</text>
        </g>
      )}

      {/* 7. MOBILE APPLICATION DEVELOPMENT — Dual Dynamic Handsets + Mascot Burst */}
      {scene === 'web-mobile' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-violet-sky)`} />
          <ComicSpeedBurst cx={260} cy={135} color="#FFD27D" opacity={0.28} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-c)`} />
          <ComicSkyline fill="#100D3B" glow="#2BD4FF" />
          {/* Left Phone */}
          <g transform="translate(158, 26) rotate(-10)">
            <rect width="124" height="214" rx="22" fill="#09153D" stroke="#040A24" strokeWidth="5.5" />
            <rect x="12" y="20" width="100" height="174" rx="12" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
            <rect x="24" y="34" width="76" height="58" rx="8" fill="#09153D" stroke="#040A24" strokeWidth="3" />
            <text x="62" y="70" textAnchor="middle" fill="#FFD038" fontFamily="Bricolage Grotesque, sans-serif" fontSize="20" fontWeight="900">iOS</text>
            <rect x="24" y="106" width="76" height="30" rx="6" fill="#FFFFFF" stroke="#040A24" strokeWidth="2.5" />
            <rect x="24" y="146" width="76" height="32" rx="6" fill="#FF6B00" stroke="#040A24" strokeWidth="2.5" />
          </g>
          {/* Right Phone */}
          <g transform="translate(284, 34) rotate(8)">
            <rect width="124" height="214" rx="22" fill="#FFFFFF" stroke="#040A24" strokeWidth="5.5" />
            <rect x="12" y="20" width="100" height="174" rx="12" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="3" />
            <circle cx="62" cy="76" r="28" fill="#09153D" stroke="#040A24" strokeWidth="3.5" />
            <path d="M49 76 L58 85 L77 65" stroke="#2BD4FF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="24" y="122" width="76" height="22" rx="6" fill="#FFFFFF" stroke="#040A24" strokeWidth="2.5" />
            <rect x="24" y="154" width="76" height="24" rx="6" fill="#09153D" stroke="#040A24" strokeWidth="2.5" />
          </g>
          <ComicMascotMini x={78} y={162} scale={0.9} />
          <ComicStarBurst x={432} y={54} label="APP!" bg="#FFD038" />
        </g>
      )}

      {/* 8. UI/UX DESIGN — Expressive Comic Designer + Vector Canvas & Palette */}
      {scene === 'web-uiux' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange-sky)`} />
          <ComicSpeedBurst cx={210} cy={135} color="#FFE599" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-d)`} />
          {/* Tilted Comic Artboard */}
          <g transform="translate(38, 30) rotate(-3)">
            <rect width="268" height="206" rx="14" fill="#FFFFFF" stroke="#040A24" strokeWidth="5.5" />
            <rect x="0" y="0" width="268" height="32" rx="10" fill="#09153D" stroke="#040A24" strokeWidth="4" />
            <text x="18" y="22" fill="#2BD4FF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="13" fontWeight="900">DESIGN SYSTEM</text>
            {/* Dynamic Bezier Curve & Pen Anchor */}
            <path d="M26 168 C74 52, 162 184, 236 66" stroke="#FF6B00" strokeWidth="7" fill="none" strokeLinecap="round" />
            <line x1="26" y1="168" x2="78" y2="78" stroke="#0077C8" strokeWidth="3" strokeDasharray="5 5" />
            <circle cx="26" cy="168" r="8" fill="#09153D" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="78" cy="78" r="7" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
            <circle cx="236" cy="66" r="8" fill="#FFD038" stroke="#040A24" strokeWidth="3" />
            {/* Swatch Bar */}
            <circle cx="44" cy="64" r="14" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
            <circle cx="78" cy="64" r="14" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
            <circle cx="112" cy="64" r="14" fill="#09153D" stroke="#040A24" strokeWidth="3" />
            <text x="172" y="182" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="34" fontWeight="900">Aa</text>
          </g>
          <ComicDesigner x={392} y={142} scale={1.04} />
          <ComicStarBurst x={328} y={54} label="UX!" bg="#2BD4FF" />
        </g>
      )}

      {/* 9. WEBSITE MAINTENANCE & SUPPORT — Comic Shield + Server Guardian */}
      {scene === 'web-maintenance' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-teal-sky)`} />
          <ComicSpeedBurst cx={280} cy={135} color="#A6F7FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-halftone-c)`} />
          <ComicSkyline fill="#061640" glow="#FF8533" />
          {/* Armored Server Tower */}
          <rect x="44" y="44" width="160" height="186" rx="14" fill="#0B194D" stroke="#040A24" strokeWidth="5" />
          <rect x="62" y="66" width="124" height="36" rx="6" fill="#173894" stroke="#2BD4FF" strokeWidth="3" />
          <rect x="62" y="116" width="124" height="36" rx="6" fill="#173894" stroke="#2BD4FF" strokeWidth="3" />
          <rect x="62" y="166" width="124" height="36" rx="6" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
          <circle cx="166" cy="84" r="6" fill="#FFD038" />
          <circle cx="166" cy="134" r="6" fill="#2BD4FF" />
          <circle cx="166" cy="184" r="6" fill="#FFFFFF" />
          {/* Giant Comic Energy Shield */}
          <path
            d="M332 34 L424 68 V136 C424 192 380 226 332 242 C284 226 240 192 240 136 V68 Z"
            fill={`url(#${uid}-gold)`}
            stroke="#040A24"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <path
            d="M332 54 L404 80 V134 C404 178 370 206 332 220 C294 206 260 178 260 134 V80 Z"
            fill="#0A194D"
            stroke="#040A24"
            strokeWidth="3.5"
          />
          <path d="M298 136 L322 160 L370 108" stroke="#2BD4FF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          {/* Lightning Energy Link */}
          <polyline points="204,136 220,122 224,144 240,132" stroke="#FFD038" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <ComicStarBurst x={232} y={54} label="SAFE" bg="#2BD4FF" />
        </g>
      )}

      {/* Heavy Graphic-Novel Comic Ink Outer Frame */}
      <rect x="3" y="3" width="474" height="264" fill="none" stroke="#040A24" strokeWidth="6" />
    </svg>
  );
}
