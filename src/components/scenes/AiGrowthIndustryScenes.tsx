import React from 'react';

export type AiGrowthIndustrySceneId =
  | 'ai-business'
  | 'ai-chatbots'
  | 'ai-automation'
  | 'ai-integrations'
  | 'ai-workflows'
  | 'ai-custom-apps'
  | 'ai-recruitment'
  | 'ai-enterprise-suite'
  | 'mkt-meta'
  | 'mkt-google'
  | 'mkt-ai-creative'
  | 'mkt-ai-video'
  | 'mkt-seo-cro'
  | 'mkt-analytics'
  | 'ind-recruitment'
  | 'ind-manufacturing'
  | 'ind-realestate'
  | 'ind-retail'
  | 'ind-professional'
  | 'ind-education'
  | 'ind-logistics'
  | 'ind-tech-consulting';

interface SceneProps {
  scene: AiGrowthIndustrySceneId;
  alt: string;
  className?: string;
}

/** Radial comic-book action speed lines */
function ActionBurst({
  cx = 240,
  cy = 135,
  color = '#FFFFFF',
  opacity = 0.28,
}: {
  cx?: number;
  cy?: number;
  color?: string;
  opacity?: number;
}) {
  const rays = [
    0, 16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240, 256, 272, 288, 304, 320, 336, 352,
  ];
  return (
    <g opacity={opacity}>
      {rays.map((deg, i) => {
        const half = i % 2 === 0 ? 3.2 : 1.8;
        const a1 = ((deg - half) * Math.PI) / 180;
        const a2 = ((deg + half) * Math.PI) / 180;
        const r = 360;
        return (
          <polygon
            key={deg}
            points={`${cx},${cy} ${(cx + Math.cos(a1) * r).toFixed(1)},${(cy + Math.sin(a1) * r).toFixed(1)} ${(cx + Math.cos(a2) * r).toFixed(1)},${(cy + Math.sin(a2) * r).toFixed(1)}`}
            fill={color}
          />
        );
      })}
    </g>
  );
}

/** Bold inked comic skyline along the lower horizon */
function CityHorizon({ fill = '#0B1342', glow = '#2BD4FF' }: { fill?: string; glow?: string }) {
  return (
    <g>
      <path
        d="M0 270 V192 H34 V156 H64 V186 H84 V136 H122 V180 H154 V162 H186 V206 H294 V164 H328 V138 H366 V178 H398 V146 H438 V188 H480 V270 Z"
        fill={fill}
        stroke="#040A24"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <g fill={glow} opacity="0.72">
        <rect x="92" y="148" width="9" height="5" />
        <rect x="106" y="148" width="9" height="5" />
        <rect x="92" y="160" width="9" height="5" />
        <rect x="336" y="150" width="9" height="5" />
        <rect x="350" y="150" width="9" height="5" />
        <rect x="408" y="158" width="9" height="5" />
        <rect x="422" y="158" width="9" height="5" />
      </g>
    </g>
  );
}

/** Expressive cel-shaded glossy white & cyan AI Android (matching reference card style) */
function ComicRobot({
  x = 122,
  y = 148,
  scale = 1,
  badge = 'AI',
}: {
  x?: number;
  y?: number;
  scale?: number;
  badge?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Antenna */}
      <line x1="0" y1="-56" x2="0" y2="-74" stroke="#040A24" strokeWidth="5" strokeLinecap="round" />
      <circle cx="0" cy="-78" r="8" fill="#2BD4FF" stroke="#040A24" strokeWidth="3.5" />
      {/* Shoulders & Torso */}
      <path
        d="M-54 118 C-52 62 -34 38 0 38 C34 38 52 62 54 118 Z"
        fill="#E2E8F0"
        stroke="#040A24"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Chest Plate */}
      <rect x="-30" y="54" width="60" height="40" rx="10" fill="#0B194D" stroke="#040A24" strokeWidth="3.5" />
      <text
        x="0"
        y="82"
        textAnchor="middle"
        fill="#2BD4FF"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontSize="22"
        fontWeight="900"
      >
        {badge}
      </text>
      {/* Shoulder Glow Rings */}
      <circle cx="-42" cy="70" r="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
      <circle cx="42" cy="70" r="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
      {/* Neck */}
      <rect x="-14" y="22" width="28" height="18" fill="#475569" stroke="#040A24" strokeWidth="3.5" />
      {/* Glossy Helmet Head */}
      <rect x="-46" y="-56" width="92" height="80" rx="28" fill="#F8FAFE" stroke="#040A24" strokeWidth="4.5" />
      {/* Ear Pods */}
      <rect x="-56" y="-28" width="12" height="28" rx="5" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
      <rect x="44" y="-28" width="12" height="28" rx="5" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
      {/* Dark Glowing Visor */}
      <rect x="-34" y="-36" width="68" height="40" rx="16" fill="#061033" stroke="#040A24" strokeWidth="3.5" />
      {/* Glowing Cyan Comic Eyes */}
      <ellipse cx="-14" cy="-16" rx="8" ry="10" fill="#2BD4FF" />
      <ellipse cx="14" cy="-16" rx="8" ry="10" fill="#2BD4FF" />
      <circle cx="-11" cy="-19" r="3" fill="#FFFFFF" />
      <circle cx="17" cy="-19" r="3" fill="#FFFFFF" />
      {/* Friendly Smile */}
      <path d="M-12 11 Q0 19 12 11" stroke="#040A24" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** Cel-shaded bearded comic tech strategist / executive */
function ComicStrategist({
  x = 92,
  y = 148,
  scale = 1,
  jacket = '#14296B',
}: {
  x?: number;
  y?: number;
  scale?: number;
  jacket?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-52 124 C-50 68 -32 46 0 46 C32 46 50 68 52 124 Z"
        fill={jacket}
        stroke="#040A24"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <polygon points="-16,48 0,94 16,48" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
      <polygon points="-5,54 5,54 8,86 0,94 -8,86" fill="#FF6B00" stroke="#040A24" strokeWidth="2.5" />
      <rect x="-10" y="30" width="20" height="20" fill="#E39B6D" stroke="#040A24" strokeWidth="3" />
      <path
        d="M-25 -10 C-25 -38 25 -38 25 -10 C25 18 15 34 0 34 C-15 34 -25 18 -25 -10 Z"
        fill="#F4B284"
        stroke="#040A24"
        strokeWidth="3.5"
      />
      <path
        d="M-28 -8 C-30 -34 -10 -48 14 -44 C32 -40 34 -18 26 -6 C20 -20 6 -24 -10 -20 C-18 -18 -24 -12 -28 -8 Z"
        fill="#0B112B"
        stroke="#040A24"
        strokeWidth="3"
      />
      <path d="M-22 6 C-20 28 -10 36 0 36 C10 36 20 28 22 6 C12 16 -12 16 -22 6 Z" fill="#0E1530" stroke="#040A24" strokeWidth="2.5" />
      <path d="M-8 18 Q0 25 9 18" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
      <rect x="-20" y="-12" width="17" height="12" rx="3" fill="#2BD4FF" fillOpacity="0.3" stroke="#040A24" strokeWidth="3" />
      <rect x="3" y="-12" width="17" height="12" rx="3" fill="#2BD4FF" fillOpacity="0.3" stroke="#040A24" strokeWidth="3" />
      <line x1="-3" y1="-6" x2="3" y2="-6" stroke="#040A24" strokeWidth="3" />
      <circle cx="-11" cy="-6" r="2.6" fill="#040A24" />
      <circle cx="11" cy="-6" r="2.6" fill="#040A24" />
    </g>
  );
}

/** Mini Lobryx Lobster Mascot for select growth/industry panels */
function LobsterMascot({ x = 88, y = 160, scale = 0.92 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M-12 -36 C-34 -74 -58 -68 -64 -46" stroke="#FF6B00" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M12 -36 C34 -74 58 -68 64 -46" stroke="#FF6B00" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M-44 114 C-42 64 -26 44 0 44 C26 44 42 64 44 114 Z" fill="#0D1E57" stroke="#040A24" strokeWidth="4" />
      <rect x="-30" y="36" width="12" height="20" rx="5" fill="#E2E8F0" stroke="#040A24" strokeWidth="3" />
      <rect x="18" y="36" width="12" height="20" rx="5" fill="#E2E8F0" stroke="#040A24" strokeWidth="3" />
      <ellipse cx="0" cy="4" rx="32" ry="34" fill="#FF7315" stroke="#040A24" strokeWidth="4" />
      <ellipse cx="0" cy="14" rx="20" ry="16" fill="#FFB057" />
      <ellipse cx="-11" cy="-2" rx="7.5" ry="9.5" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
      <ellipse cx="11" cy="-2" rx="7.5" ry="9.5" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
      <circle cx="-9" cy="-1" r="3.8" fill="#040A24" />
      <circle cx="13" cy="-1" r="3.8" fill="#040A24" />
      <path d="M-14 15 Q0 28 14 15 Z" fill="#040A24" />
      <path d="M-10 16 H10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <rect x="-29" y="-30" width="58" height="14" rx="7" fill="#8C5214" stroke="#040A24" strokeWidth="3" />
      <circle cx="-13" cy="-23" r="10" fill="#2BD4FF" stroke="#D99B26" strokeWidth="3.5" />
      <circle cx="13" cy="-23" r="10" fill="#2BD4FF" stroke="#D99B26" strokeWidth="3.5" />
      <circle cx="-13" cy="-23" r="12" fill="none" stroke="#040A24" strokeWidth="2.5" />
      <circle cx="13" cy="-23" r="12" fill="none" stroke="#040A24" strokeWidth="2.5" />
    </g>
  );
}

/** Dynamic comic action burst label */
function ComicPop({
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
        points="0,-24 8,-10 24,-14 15,-2 28,8 12,11 14,24 0,14 -14,24 -12,11 -28,8 -15,-2 -24,-14 -8,-10"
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

export function AiGrowthIndustryScene({ scene, alt, className = 'w-full h-full' }: SceneProps) {
  const uid = `agi-${scene}`;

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
        <pattern id={`${uid}-dots-w`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.4" fill="#FFFFFF" fillOpacity="0.22" />
        </pattern>
        <pattern id={`${uid}-dots-b`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.6" fill="#040A24" fillOpacity="0.22" />
        </pattern>
        <linearGradient id={`${uid}-purple`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B84DFF" />
          <stop offset="55%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#1E1058" />
        </linearGradient>
        <linearGradient id={`${uid}-cyan`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26E5FF" />
          <stop offset="55%" stopColor="#0080DC" />
          <stop offset="100%" stopColor="#071B54" />
        </linearGradient>
        <linearGradient id={`${uid}-orange`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFCA28" />
          <stop offset="55%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#9C2300" />
        </linearGradient>
        <linearGradient id={`${uid}-emerald`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2BFFCE" />
          <stop offset="55%" stopColor="#00959E" />
          <stop offset="100%" stopColor="#08214F" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD23F" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      {/* ==================== AI & AUTOMATION (8 UNIQUE COMIC PANELS) ==================== */}

      {scene === 'ai-business' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-purple)`} />
          <ActionBurst cx={260} cy={135} color="#E9B8FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#160C47" glow="#2BD4FF" />
          <ComicRobot x={118} y={162} scale={1.04} badge="AI" />
          {/* Tilted Holographic Strategy Core */}
          <g transform="translate(206, 36) rotate(4)">
            <rect width="234" height="162" rx="14" fill="#081440" stroke="#040A24" strokeWidth="5" />
            <rect x="14" y="14" width="206" height="30" rx="6" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
            <text x="117" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">AI DECISION CORE</text>
            <polyline points="28,132 68,94 114,108 162,64 206,74" stroke="#2BD4FF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="162" cy="64" r="8" fill="#FFD038" stroke="#040A24" strokeWidth="3" />
            <circle cx="206" cy="74" r="8" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
          </g>
          <ComicPop x={430} y={54} label="SMART" bg="#FFD038" />
        </g>
      )}

      {scene === 'ai-chatbots' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan)`} />
          <ActionBurst cx={150} cy={140} color="#B8F6FF" opacity={0.36} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071742" glow="#FFD038" />
          <ComicRobot x={112} y={162} scale={1.04} badge="BOT" />
          {/* Expressive Comic Speech Bubbles Right */}
          <g>
            <path
              d="M214 34 H438 A14 14 0 0 1 452 48 V92 A14 14 0 0 1 438 106 H244 L216 122 L226 106 H214 A14 14 0 0 1 200 92 V48 A14 14 0 0 1 214 34 Z"
              fill="#FFFFFF"
              stroke="#040A24"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <text x="326" y="76" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">HOW CAN I HELP?</text>
            <path
              d="M236 132 H442 A14 14 0 0 1 456 146 V186 A14 14 0 0 1 442 200 H428 L442 218 L404 200 H236 A14 14 0 0 1 222 186 V146 A14 14 0 0 1 236 132 Z"
              fill={`url(#${uid}-gold)`}
              stroke="#040A24"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <text x="339" y="172" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="16" fontWeight="900">INSTANT 24/7 REPLY!</text>
          </g>
        </g>
      )}

      {scene === 'ai-automation' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange)`} />
          <ActionBurst cx={240} cy={125} color="#FFF0B0" opacity={0.35} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-b)`} />
          <CityHorizon fill="#1B0E38" glow="#2BD4FF" />
          {/* Heavy Inked Conveyor Pipeline */}
          <rect x="28" y="176" width="424" height="32" rx="16" fill="#09153D" stroke="#040A24" strokeWidth="5" />
          <circle cx="64" cy="192" r="9" fill="#FFD038" stroke="#040A24" strokeWidth="3" />
          <circle cx="182" cy="192" r="9" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
          <circle cx="298" cy="192" r="9" fill="#FFD038" stroke="#040A24" strokeWidth="3" />
          <circle cx="416" cy="192" r="9" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
          {/* Automated Comic Task Pods + Lightning Bolts */}
          <rect x="44" y="54" width="108" height="84" rx="12" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <text x="98" y="102" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="16" fontWeight="900">INPUT</text>
          <rect x="186" y="34" width="108" height="104" rx="12" fill="#0A194D" stroke="#040A24" strokeWidth="5" />
          <polygon points="244,50 222,88 242,88 234,122 260,82 240,82" fill="#FFD038" stroke="#040A24" strokeWidth="3" strokeLinejoin="round" />
          <rect x="328" y="54" width="108" height="84" rx="12" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <text x="382" y="102" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="16" fontWeight="900">AUTO!</text>
          <path d="M152 96 H186 M294 96 H328 M98 138 V176 M240 138 V176 M382 138 V176" stroke="#040A24" strokeWidth="6" />
          <path d="M152 96 H186 M294 96 H328 M98 138 V176 M240 138 V176 M382 138 V176" stroke="#FFD038" strokeWidth="2.5" />
        </g>
      )}

      {scene === 'ai-integrations' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-emerald)`} />
          <ActionBurst cx={240} cy={135} color="#B8FFF0" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          {/* Energy Conduits */}
          <path d="M112 72 L240 135 L368 72 M112 198 L240 135 L368 198" stroke="#040A24" strokeWidth="10" />
          <path d="M112 72 L240 135 L368 72 M112 198 L240 135 L368 198" stroke="#FFD038" strokeWidth="4" />
          {/* Central Comic AI Plug Hub */}
          <rect x="170" y="80" width="140" height="110" rx="18" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="5.5" />
          <circle cx="240" cy="135" r="32" fill="#09153D" stroke="#040A24" strokeWidth="4" />
          <text x="240" y="143" textAnchor="middle" fill="#2BD4FF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="22" fontWeight="900">AI</text>
          {/* Connected App Nodes */}
          <rect x="34" y="42" width="96" height="58" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <text x="82" y="77" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="15" fontWeight="900">CRM</text>
          <rect x="34" y="170" width="96" height="58" rx="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <text x="82" y="205" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="15" fontWeight="900">MAIL</text>
          <rect x="350" y="42" width="96" height="58" rx="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <text x="398" y="77" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="15" fontWeight="900">ERP</text>
          <rect x="350" y="170" width="96" height="58" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <text x="398" y="205" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="15" fontWeight="900">API</text>
        </g>
      )}

      {scene === 'ai-workflows' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-purple)`} />
          <ActionBurst cx={240} cy={135} color="#FFD9A8" opacity={0.28} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          {/* Bold Comic Branching Flow */}
          <path d="M116 135 H176 L216 66 H266 M176 135 H266 M176 135 L216 204 H266" stroke="#040A24" strokeWidth="9" strokeLinejoin="round" />
          <path d="M116 135 H176 L216 66 H266 M176 135 H266 M176 135 L216 204 H266" stroke="#2BD4FF" strokeWidth="4" strokeLinejoin="round" />
          <path d="M356 66 L402 135 M356 135 H402 M356 204 L402 135" stroke="#040A24" strokeWidth="8" />
          <path d="M356 66 L402 135 M356 135 H402 M356 204 L402 135" stroke="#FFD038" strokeWidth="3.5" />
          <rect x="30" y="96" width="94" height="78" rx="14" fill="#FFFFFF" stroke="#040A24" strokeWidth="5" />
          <text x="77" y="141" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="16" fontWeight="900">TRIGGER</text>
          <rect x="262" y="38" width="100" height="54" rx="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <text x="312" y="71" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">ROUTE A</text>
          <rect x="262" y="108" width="100" height="54" rx="10" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="4.5" />
          <text x="312" y="141" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">AI AGENT</text>
          <rect x="262" y="178" width="100" height="54" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <text x="312" y="211" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">ROUTE B</text>
          <circle cx="418" cy="135" r="32" fill="#2BD4FF" stroke="#040A24" strokeWidth="5" />
          <path d="M404 135 L414 145 L434 123" stroke="#040A24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {scene === 'ai-custom-apps' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan)`} />
          <ActionBurst cx={260} cy={135} color="#A6F3FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071640" glow="#FF6B00" />
          <LobsterMascot x={92} y={162} scale={0.94} />
          {/* Custom AI Copilot Panel */}
          <g transform="translate(178, 34) rotate(-3)">
            <rect width="266" height="190" rx="14" fill="#09153D" stroke="#040A24" strokeWidth="5.5" />
            <rect x="16" y="16" width="234" height="36" rx="8" fill="#2BD4FF" stroke="#040A24" strokeWidth="3.5" />
            <text x="133" y="40" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="15" fontWeight="900">CUSTOM AI COPILOT</text>
            <rect x="16" y="66" width="110" height="108" rx="8" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="3.5" />
            <polygon points="71,86 84,116 112,118 90,136 96,164 71,148 46,164 52,136 30,118 58,116" fill="#09153D" stroke="#040A24" strokeWidth="2.5" />
            <rect x="138" y="66" width="112" height="48" rx="8" fill="#FFFFFF" stroke="#040A24" strokeWidth="3.5" />
            <path d="M152 84 H232 M152 98 H212" stroke="#09153D" strokeWidth="5" strokeLinecap="round" />
            <rect x="138" y="126" width="112" height="48" rx="8" fill="#173894" stroke="#2BD4FF" strokeWidth="3" />
            <path d="M152 144 H228 M152 158 H200" stroke="#2BD4FF" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )}

      {scene === 'ai-recruitment' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange)`} />
          <ActionBurst cx={154} cy={135} color="#FFF0B8" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-b)`} />
          {/* Glowing Comic Talent Radar */}
          <circle cx="144" cy="135" r="88" fill="#09153D" stroke="#040A24" strokeWidth="5.5" />
          <circle cx="144" cy="135" r="58" fill="none" stroke="#2BD4FF" strokeWidth="3.5" strokeDasharray="8 6" />
          <circle cx="144" cy="135" r="26" fill="#FF6B00" stroke="#040A24" strokeWidth="4" />
          <line x1="144" y1="135" x2="210" y2="76" stroke="#FFD038" strokeWidth="5" strokeLinecap="round" />
          <circle cx="192" cy="96" r="8" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
          {/* Comic Shortlisted Candidate Cards */}
          <rect x="258" y="34" width="186" height="58" rx="12" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <circle cx="290" cy="63" r="16" fill="#FF6B00" stroke="#040A24" strokeWidth="3" />
          <path d="M318 55 H422 M318 71 H386" stroke="#09153D" strokeWidth="5" strokeLinecap="round" />
          <rect x="258" y="106" width="186" height="58" rx="12" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <circle cx="290" cy="135" r="16" fill="#09153D" stroke="#040A24" strokeWidth="3" />
          <path d="M318 127 H422 M318 143 H378" stroke="#040A24" strokeWidth="5" strokeLinecap="round" />
          <rect x="258" y="178" width="186" height="58" rx="12" fill="#0A194D" stroke="#040A24" strokeWidth="4.5" />
          <circle cx="290" cy="207" r="16" fill="#FFD038" stroke="#040A24" strokeWidth="3" />
          <path d="M318 199 H414 M318 215 H368" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <ComicPop x={426} y={48} label="MATCH" bg="#FFD038" />
        </g>
      )}

      {scene === 'ai-enterprise-suite' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-emerald)`} />
          <ActionBurst cx={240} cy={135} color="#B8FFF5" opacity={0.35} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071B47" glow="#2BD4FF" />
          {/* Tilted Comic Enterprise Command Screen (ATS · HRMS · LMS matching reference!) */}
          <g transform="translate(48, 36) rotate(-3)">
            <rect width="384" height="192" rx="16" fill="#081440" stroke="#040A24" strokeWidth="5.5" />
            <rect x="18" y="18" width="348" height="44" rx="8" fill="#132D7A" stroke="#2BD4FF" strokeWidth="2.5" />
            <polyline points="36,48 92,30 144,44 210,24 282,36 348,22" stroke="#2BD4FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* 3 Bold Module Blocks */}
            <rect x="20" y="80" width="104" height="88" rx="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="4" />
            <text x="72" y="134" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="26" fontWeight="900">ATS</text>
            <rect x="140" y="80" width="104" height="88" rx="10" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="4" />
            <text x="192" y="134" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="26" fontWeight="900">HRMS</text>
            <rect x="260" y="80" width="104" height="88" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4" />
            <text x="312" y="134" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="26" fontWeight="900">LMS</text>
          </g>
          <ComicPop x={428} y={54} label="SUITE" bg="#FF6B00" fg="#FFFFFF" />
        </g>
      )}

      {/* ==================== PERFORMANCE MARKETING (6 UNIQUE COMIC PANELS) ==================== */}

      {scene === 'mkt-meta' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange)`} />
          <ActionBurst cx={180} cy={135} color="#FFF3B8" opacity={0.38} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-b)`} />
          {/* Giant Comic Megaphone Blasting Social Ads (matching reference!) */}
          <g transform="translate(76, 134) rotate(-14)">
            <rect x="-12" y="24" width="24" height="58" rx="8" fill="#0B194D" stroke="#040A24" strokeWidth="4.5" />
            <polygon points="-24,-18 118,-62 118,62 -24,18" fill="#FF6B00" stroke="#040A24" strokeWidth="5.5" strokeLinejoin="round" />
            <ellipse cx="118" cy="0" rx="20" ry="62" fill="#09153D" stroke="#040A24" strokeWidth="5" />
            <ellipse cx="118" cy="0" rx="10" ry="38" fill="#FFD038" />
            <rect x="-38" y="-22" width="24" height="44" rx="10" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          </g>
          {/* Flying Social Ad Cards Right */}
          <g transform="translate(264, 34) rotate(-8)">
            <rect width="84" height="84" rx="18" fill="#1877F2" stroke="#040A24" strokeWidth="4.5" />
            <text x="42" y="54" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="34" fontWeight="900">∞</text>
          </g>
          <g transform="translate(358, 86) rotate(10)">
            <rect width="84" height="84" rx="18" fill="#E1306C" stroke="#040A24" strokeWidth="4.5" />
            <rect x="20" y="20" width="44" height="44" rx="12" fill="none" stroke="#FFFFFF" strokeWidth="5" />
            <circle cx="42" cy="42" r="10" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          </g>
          <g transform="translate(254, 152) rotate(5)">
            <rect width="90" height="82" rx="16" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
            <text x="45" y="50" textAnchor="middle" fill="#FF6B00" fontFamily="Bricolage Grotesque, sans-serif" fontSize="22" fontWeight="900">REELS</text>
          </g>
        </g>
      )}

      {scene === 'mkt-google' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan)`} />
          <ActionBurst cx={240} cy={135} color="#B8F6FF" opacity={0.36} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071642" glow="#FFD038" />
          {/* Bold Comic Search Bar Top */}
          <rect x="38" y="28" width="404" height="50" rx="25" fill="#FFFFFF" stroke="#040A24" strokeWidth="5" />
          <circle cx="70" cy="53" r="12" fill="none" stroke="#FF6B00" strokeWidth="5" />
          <line x1="79" y1="62" x2="88" y2="70" stroke="#FF6B00" strokeWidth="5" strokeLinecap="round" />
          <text x="108" y="60" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">HIGH-INTENT SEARCH ADS</text>
          {/* YouTube Video Card Left */}
          <rect x="40" y="98" width="210" height="136" rx="14" fill="#FF2A2A" stroke="#040A24" strokeWidth="5" />
          <polygon points="126,136 184,166 126,196" fill="#FFFFFF" stroke="#040A24" strokeWidth="4" strokeLinejoin="round" />
          {/* Search Ad Result Stack Right */}
          <rect x="268" y="98" width="172" height="60" rx="10" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="4.5" />
          <text x="354" y="134" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="17" fontWeight="900">TOP AD</text>
          <rect x="268" y="174" width="172" height="60" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <text x="354" y="210" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="16" fontWeight="900">SHOPPING</text>
        </g>
      )}

      {scene === 'mkt-ai-creative' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-purple)`} />
          <ActionBurst cx={240} cy={135} color="#FFD4FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          {/* 3 Vibrant Tilted Ad Variation Posters */}
          <g transform="translate(34, 46) rotate(-6)">
            <rect width="122" height="178" rx="12" fill="#2BD4FF" stroke="#040A24" strokeWidth="5" />
            <rect x="14" y="16" width="94" height="92" rx="8" fill="#09153D" stroke="#040A24" strokeWidth="3.5" />
            <text x="61" y="72" textAnchor="middle" fill="#FFD038" fontFamily="Bricolage Grotesque, sans-serif" fontSize="28" fontWeight="900">A</text>
            <rect x="14" y="122" width="94" height="18" rx="5" fill="#FFFFFF" stroke="#040A24" strokeWidth="2.5" />
            <rect x="14" y="148" width="66" height="16" rx="5" fill="#FF6B00" stroke="#040A24" strokeWidth="2.5" />
          </g>
          <g transform="translate(178, 28)">
            <rect width="126" height="206" rx="14" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="5.5" />
            <rect x="14" y="16" width="98" height="114" rx="10" fill="#09153D" stroke="#040A24" strokeWidth="3.5" />
            <text x="63" y="84" textAnchor="middle" fill="#2BD4FF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="34" fontWeight="900">AI</text>
            <rect x="14" y="144" width="98" height="20" rx="5" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
            <rect x="14" y="172" width="98" height="20" rx="5" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
          </g>
          <g transform="translate(324, 46) rotate(6)">
            <rect width="122" height="178" rx="12" fill="#FFFFFF" stroke="#040A24" strokeWidth="5" />
            <rect x="14" y="16" width="94" height="92" rx="8" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
            <text x="61" y="72" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="28" fontWeight="900">B</text>
            <rect x="14" y="122" width="94" height="18" rx="5" fill="#09153D" />
            <rect x="14" y="148" width="76" height="16" rx="5" fill="#2BD4FF" stroke="#040A24" strokeWidth="2.5" />
          </g>
          <ComicPop x={241} y={34} label="TEST!" bg="#2BD4FF" />
        </g>
      )}

      {scene === 'mkt-ai-video' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange)`} />
          <ActionBurst cx={240} cy={112} color="#FFF0B0" opacity={0.36} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-b)`} />
          {/* Comic Cinema Clapboard & Action Monitor */}
          <rect x="48" y="34" width="384" height="148" rx="14" fill="#09153D" stroke="#040A24" strokeWidth="5.5" />
          {/* Clapboard Stripes */}
          <path d="M48 64 H432" stroke="#040A24" strokeWidth="5" />
          <path d="M84 34 L68 64 M144 34 L128 64 M204 34 L188 64 M264 34 L248 64 M324 34 L308 64 M384 34 L368 64" stroke="#FFD038" strokeWidth="10" />
          {/* Play Screen */}
          <rect x="68" y="76" width="212" height="90" rx="8" fill="#173894" stroke="#2BD4FF" strokeWidth="3.5" />
          <circle cx="174" cy="121" r="28" fill="#FF6B00" stroke="#040A24" strokeWidth="4" />
          <polygon points="166,108 192,121 166,134" fill="#FFFFFF" />
          <rect x="296" y="76" width="116" height="40" rx="6" fill="#2BD4FF" stroke="#040A24" strokeWidth="3" />
          <text x="354" y="102" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">HOOKS</text>
          <rect x="296" y="126" width="116" height="40" rx="6" fill="#FFFFFF" stroke="#040A24" strokeWidth="3" />
          <text x="354" y="152" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">REELS</text>
          {/* Timeline Track */}
          <rect x="48" y="196" width="384" height="44" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <rect x="66" y="210" width="122" height="16" rx="4" fill="#FF6B00" stroke="#040A24" strokeWidth="2.5" />
          <rect x="198" y="210" width="150" height="16" rx="4" fill="#2BD4FF" stroke="#040A24" strokeWidth="2.5" />
          <line x1="234" y1="188" x2="234" y2="246" stroke="#040A24" strokeWidth="5" />
        </g>
      )}

      {scene === 'mkt-seo-cro' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-emerald)`} />
          <ActionBurst cx={310} cy={125} color="#B8FFF5" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071B45" glow="#FFD038" />
          {/* Bold Comic Conversion Funnel Left */}
          <polygon points="44,48 228,48 176,138 96,138" fill="#FFFFFF" stroke="#040A24" strokeWidth="5" strokeLinejoin="round" />
          <text x="136" y="102" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="20" fontWeight="900">TRAFFIC</text>
          <polygon points="96,138 176,138 158,224 114,224" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="5" strokeLinejoin="round" />
          <text x="136" y="186" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="16" fontWeight="900">CRO</text>
          {/* Giant Rising SEO Bar Chart + Rocket Arrow Right */}
          <rect x="260" y="168" width="44" height="64" rx="6" fill="#0B194D" stroke="#040A24" strokeWidth="4.5" />
          <rect x="318" y="122" width="44" height="110" rx="6" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <rect x="376" y="68" width="44" height="164" rx="6" fill="#FF6B00" stroke="#040A24" strokeWidth="4.5" />
          <polyline points="264,142 332,96 402,38" stroke="#040A24" strokeWidth="9" strokeLinecap="round" />
          <polyline points="264,142 332,96 402,38" stroke="#FFD038" strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="416,28 408,56 386,38" fill="#FFD038" stroke="#040A24" strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      )}

      {scene === 'mkt-analytics' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-purple)`} />
          <ActionBurst cx={280} cy={135} color="#E6C2FF" opacity={0.32} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#150C45" glow="#2BD4FF" />
          <ComicStrategist x={92} y={154} scale={1.0} jacket="#0D2166" />
          {/* Tilted Comic Executive Analytics Screen */}
          <g transform="translate(174, 34) rotate(3)">
            <rect width="272" height="190" rx="14" fill="#09153D" stroke="#040A24" strokeWidth="5.5" />
            <rect x="16" y="18" width="112" height="54" rx="8" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
            <text x="72" y="52" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">ROAS</text>
            <rect x="142" y="18" width="114" height="54" rx="8" fill="#2BD4FF" stroke="#040A24" strokeWidth="3.5" />
            <text x="199" y="52" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="18" fontWeight="900">KPI</text>
            <rect x="16" y="86" width="240" height="88" rx="8" fill="#132B78" stroke="#2BD4FF" strokeWidth="3" />
            <polyline points="34,154 84,124 134,136 186,102 238,112" stroke="#FFD038" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}

      {/* ==================== INDUSTRIES (7 UNIQUE COMIC PANELS) ==================== */}

      {scene === 'ind-recruitment' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan)`} />
          <ActionBurst cx={180} cy={135} color="#B8F6FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071640" glow="#FF6B00" />
          <ComicStrategist x={108} y={154} scale={1.04} jacket="#FF6B00" />
          {/* Talent Pipeline Cards */}
          <rect x="206" y="34" width="234" height="56" rx="12" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <text x="323" y="68" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="17" fontWeight="900">TALENT SOURCING</text>
          <rect x="206" y="106" width="234" height="56" rx="12" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="4.5" />
          <text x="323" y="140" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="17" fontWeight="900">AI SCREENING</text>
          <rect x="206" y="178" width="234" height="56" rx="12" fill="#09153D" stroke="#040A24" strokeWidth="4.5" />
          <text x="323" y="212" textAnchor="middle" fill="#2BD4FF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="17" fontWeight="900">ONBOARDING</text>
        </g>
      )}

      {scene === 'ind-manufacturing' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange)`} />
          <ActionBurst cx={260} cy={125} color="#FFF0B0" opacity={0.35} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-b)`} />
          {/* Bold Comic Smart Factory & Precision Robotic Arm */}
          <polygon
            points="26,238 26,118 104,68 104,118 182,68 182,118 260,68 260,238"
            fill="#0D2166"
            stroke="#040A24"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <rect x="52" y="152" width="52" height="86" fill="#FFD038" stroke="#040A24" strokeWidth="4" />
          <rect x="128" y="148" width="106" height="46" rx="6" fill="#2BD4FF" stroke="#040A24" strokeWidth="4" />
          {/* Robotic Assembly Arm */}
          <rect x="292" y="204" width="152" height="34" rx="8" fill="#09153D" stroke="#040A24" strokeWidth="5" />
          <path d="M368 204 L328 134 L394 76 L434 100" stroke="#040A24" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M368 204 L328 134 L394 76 L434 100" stroke="#FFD038" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="328" cy="134" r="16" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <circle cx="394" cy="76" r="14" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <ComicPop x={422} y={142} label="IOT!" bg="#2BD4FF" />
        </g>
      )}

      {scene === 'ind-realestate' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan)`} />
          <ActionBurst cx={210} cy={120} color="#B8F6FF" opacity={0.36} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          {/* Heroic Comic Architectural Towers */}
          <polygon points="44,252 44,90 124,48 124,252" fill="#0D2166" stroke="#040A24" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="148,252 148,36 242,36 242,252" fill="#173894" stroke="#040A24" strokeWidth="5" strokeLinejoin="round" />
          <polygon points="264,252 264,104 344,76 344,252" fill="#09153D" stroke="#040A24" strokeWidth="5" strokeLinejoin="round" />
          <g fill="#FFD038">
            <rect x="168" y="64" width="54" height="10" rx="2" />
            <rect x="168" y="88" width="54" height="10" rx="2" />
            <rect x="168" y="112" width="54" height="10" rx="2" />
            <rect x="168" y="136" width="54" height="10" rx="2" />
            <rect x="168" y="160" width="54" height="10" rx="2" />
          </g>
          {/* Floating Comic Location Pin Badge */}
          <path
            d="M402 52 C434 52 454 78 454 106 C454 146 402 198 402 198 C402 198 350 146 350 106 C350 78 370 52 402 52 Z"
            fill={`url(#${uid}-gold)`}
            stroke="#040A24"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <polygon points="402,80 426,102 426,126 378,126 378,102" fill="#FFFFFF" stroke="#040A24" strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      )}

      {scene === 'ind-retail' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-purple)`} />
          <ActionBurst cx={240} cy={135} color="#FFD4FF" opacity={0.32} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <LobsterMascot x={84} y={160} scale={0.9} />
          {/* D2C Storefront + Fulfilment Cartons */}
          <rect x="158" y="42" width="186" height="186" rx="14" fill="#FFFFFF" stroke="#040A24" strokeWidth="5" />
          <rect x="174" y="60" width="154" height="86" rx="10" fill="#0B194D" stroke="#040A24" strokeWidth="3.5" />
          <text x="251" y="112" textAnchor="middle" fill="#FFD038" fontFamily="Bricolage Grotesque, sans-serif" fontSize="26" fontWeight="900">D2C</text>
          <rect x="174" y="160" width="154" height="46" rx="8" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
          <text x="251" y="190" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="16" fontWeight="900">OMNICHANNEL</text>
          {/* Stacked Parcels Right */}
          <rect x="360" y="142" width="92" height="86" rx="8" fill="#FFD038" stroke="#040A24" strokeWidth="4.5" />
          <rect x="374" y="72" width="76" height="70" rx="8" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <line x1="406" y1="142" x2="406" y2="228" stroke="#040A24" strokeWidth="4" />
          <line x1="412" y1="72" x2="412" y2="142" stroke="#040A24" strokeWidth="4" />
        </g>
      )}

      {scene === 'ind-professional' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-emerald)`} />
          <ActionBurst cx={260} cy={135} color="#B8FFF5" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071B45" glow="#FFD038" />
          <ComicStrategist x={96} y={154} scale={1.02} jacket="#132B78" />
          {/* Tilted Advisory Dossier & Portal */}
          <g transform="translate(178, 34) rotate(-3)">
            <rect width="128" height="190" rx="12" fill="#FFFFFF" stroke="#040A24" strokeWidth="5" />
            <rect x="16" y="18" width="96" height="24" rx="5" fill="#09153D" />
            <path d="M18 66 H110 M18 88 H98 M18 110 H108 M18 132 H84" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="94" cy="160" r="16" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
          </g>
          <g transform="translate(318, 54) rotate(4)">
            <rect width="132" height="164" rx="12" fill="#09153D" stroke="#040A24" strokeWidth="5" />
            <circle cx="66" cy="70" r="34" fill="none" stroke="#FF6B00" strokeWidth="11" strokeDasharray="136 78" />
            <circle cx="66" cy="70" r="34" fill="none" stroke="#2BD4FF" strokeWidth="11" strokeDasharray="66 148" strokeDashoffset="-142" />
            <rect x="20" y="122" width="92" height="22" rx="6" fill="#FFD038" stroke="#040A24" strokeWidth="3" />
          </g>
        </g>
      )}

      {scene === 'ind-education' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-orange)`} />
          <ActionBurst cx={240} cy={112} color="#FFF0B0" opacity={0.36} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-b)`} />
          <CityHorizon fill="#1B0E38" glow="#2BD4FF" />
          {/* Giant Iconic Comic Graduation Cap + Digital LMS Portal */}
          <polygon
            points="240,26 402,88 240,150 78,88"
            fill="#09153D"
            stroke="#040A24"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <path d="M144 114 V178 C144 202 336 202 336 178 V114" fill="#2BD4FF" stroke="#040A24" strokeWidth="5" />
          <line x1="398" y1="88" x2="398" y2="168" stroke="#FFD038" strokeWidth="6" strokeLinecap="round" />
          <circle cx="398" cy="176" r="12" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
          {/* Progress Bar */}
          <rect x="96" y="206" width="288" height="36" rx="10" fill="#FFFFFF" stroke="#040A24" strokeWidth="4.5" />
          <rect x="108" y="216" width="194" height="16" rx="5" fill="#FF6B00" stroke="#040A24" strokeWidth="2.5" />
          <ComicPop x={86} y={54} label="LMS!" bg="#2BD4FF" />
        </g>
      )}

      {scene === 'ind-logistics' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-cyan)`} />
          <ActionBurst cx={240} cy={135} color="#B8F6FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#071642" glow="#FFD038" />
          {/* Bold Comic Global Route Path */}
          <path d="M36 196 C128 84, 224 190, 314 74 T448 88" stroke="#040A24" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M36 196 C128 84, 224 190, 314 74 T448 88" stroke="#FFD038" strokeWidth="4.5" strokeDasharray="10 8" fill="none" strokeLinecap="round" />
          <circle cx="72" cy="166" r="18" fill="#FF6B00" stroke="#040A24" strokeWidth="4.5" />
          <circle cx="236" cy="144" r="18" fill="#2BD4FF" stroke="#040A24" strokeWidth="4.5" />
          <circle cx="404" cy="76" r="20" fill="#FFD038" stroke="#040A24" strokeWidth="4.5" />
          {/* Comic Cargo Container Block */}
          <rect x="242" y="168" width="204" height="68" rx="10" fill="#FF6B00" stroke="#040A24" strokeWidth="5" />
          <line x1="278" y1="168" x2="278" y2="236" stroke="#040A24" strokeWidth="4" />
          <line x1="316" y1="168" x2="316" y2="236" stroke="#040A24" strokeWidth="4" />
          <line x1="354" y1="168" x2="354" y2="236" stroke="#040A24" strokeWidth="4" />
          <line x1="392" y1="168" x2="392" y2="236" stroke="#040A24" strokeWidth="4" />
          <ComicPop x={98} y={66} label="TRACK" bg="#FFD038" />
        </g>
      )}

      {scene === 'ind-tech-consulting' && (
        <g>
          <rect width="480" height="270" fill={`url(#${uid}-purple)`} />
          <ActionBurst cx={280} cy={128} color="#B8F0FF" opacity={0.34} />
          <rect width="480" height="270" fill={`url(#${uid}-dots-w)`} />
          <CityHorizon fill="#0D0C3A" glow="#FF8533" />
          <ComicStrategist x={94} y={154} scale={1.04} jacket="#0D2166" />
          {/* Tilted Holographic Architecture & Digital Roadmap Board */}
          <g transform="translate(172, 30) rotate(2.5)">
            <rect width="276" height="196" rx="14" fill="#09153D" stroke="#040A24" strokeWidth="5.5" />
            <rect x="16" y="16" width="244" height="34" rx="8" fill={`url(#${uid}-gold)`} stroke="#040A24" strokeWidth="3.5" />
            <text x="138" y="39" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14.5" fontWeight="900">TECH ARCHITECTURE ROADMAP</text>
            {/* Connected Blueprint Nodes */}
            <path d="M72 96 H138 V142 H206 M138 96 H206" stroke="#2BD4FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="24" y="72" width="76" height="46" rx="8" fill="#2BD4FF" stroke="#040A24" strokeWidth="3.5" />
            <text x="62" y="100" textAnchor="middle" fill="#040A24" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">AUDIT</text>
            <rect x="184" y="72" width="76" height="46" rx="8" fill="#FFFFFF" stroke="#040A24" strokeWidth="3.5" />
            <text x="222" y="100" textAnchor="middle" fill="#09153D" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">CLOUD</text>
            <rect x="184" y="132" width="76" height="46" rx="8" fill="#FF6B00" stroke="#040A24" strokeWidth="3.5" />
            <text x="222" y="160" textAnchor="middle" fill="#FFFFFF" fontFamily="Bricolage Grotesque, sans-serif" fontSize="14" fontWeight="900">SCALE</text>
            <rect x="24" y="132" width="140" height="46" rx="8" fill="#173894" stroke="#2BD4FF" strokeWidth="3" />
            <polyline points="38,166 64,148 92,158 124,140 150,146" stroke="#FFD038" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <ComicPop x={432} y={50} label="CTO!" bg="#2BD4FF" />
        </g>
      )}

      {/* Heavy Graphic-Novel Comic Ink Outer Frame */}
      <rect x="3" y="3" width="474" height="264" fill="none" stroke="#040A24" strokeWidth="6" />
    </svg>
  );
}
