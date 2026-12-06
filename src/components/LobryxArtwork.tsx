import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';

interface LobryxLogoProps {
  variant?: 'header' | 'footer' | 'intro';
  className?: string;
}

/**
 * Displays the exact supplied Lobryx Technologies logo without distortion or recolouring.
 * Frames the wide horizontal artwork inside the 1:1 source PNG cleanly so it renders large, broad, and readable.
 */
export function LobryxLogo({ variant = 'header', className = '' }: LobryxLogoProps) {
  const sizeClasses: Record<'header' | 'footer' | 'intro', string> = {
    header: 'w-[188px] sm:w-[225px] lg:w-[248px] aspect-[3.1/1]',
    footer: 'w-[250px] sm:w-[300px] aspect-[3.1/1]',
    intro: 'w-[300px] sm:w-[420px] md:w-[480px] aspect-[3.1/1]',
  };

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-sm ${sizeClasses[variant]} ${className}`}
    >
      <img
        src={SITE_CONFIG.logoPath}
        alt="Lobryx Technologies"
        className="w-full h-auto max-w-none block select-none"
        referrerPolicy="no-referrer"
      />
    </span>
  );
}

interface ShopifyPartnerBadgeProps {
  variant?: 'card' | 'compact';
  className?: string;
}

/**
 * Displays the official Shopify Certified Partner badge exactly as supplied on a crisp light emblem surface
 * so its black typography and green icon remain sharp and legible across dark and light sections.
 */
export function ShopifyPartnerBadge({
  variant = 'card',
  className = '',
}: ShopifyPartnerBadgeProps) {
  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center gap-4 rounded-xl border border-[#95BF47]/55 bg-[#081238] px-4 py-3 shadow-md ${className}`}
      >
        <span className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
          <img
            src={SITE_CONFIG.shopifyPartnerBadgePath}
            alt="Shopify Certified Partner"
            loading="eager"
            decoding="async"
            className="h-full w-full object-contain select-none"
            referrerPolicy="no-referrer"
          />
        </span>
        <div className="min-w-0 leading-snug">
          <p className="text-[11px] font-mono font-semibold text-[#A7E055]">Official Partner</p>
          <p className="font-display text-sm sm:text-base font-bold text-white">
            Shopify Certified Partner
          </p>
          <p className="mt-0.5 text-xs text-slate-300">Storefronts · Themes · Apps</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-5 rounded-2xl border-2 border-[#95BF47]/65 bg-[#081238] px-5 py-4 shadow-xl ${className}`}
    >
      <span className="flex h-28 w-28 sm:h-32 sm:w-32 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
        <img
          src={SITE_CONFIG.shopifyPartnerBadgePath}
          alt="Shopify Certified Partner"
          loading="eager"
          decoding="async"
          className="h-full w-full object-contain select-none"
          referrerPolicy="no-referrer"
        />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-mono font-semibold text-[#A7E055]">
          Verified Commerce Partner
        </p>
        <p className="font-display text-lg sm:text-xl font-extrabold text-white leading-tight mt-0.5">
          Shopify Certified Partner
        </p>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-[230px]">
          Custom storefronts, checkout UX &amp; fulfillment apps
        </p>
      </div>
    </div>
  );
}

interface HeroComicFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClassName?: string;
  priority?: boolean;
}

/**
 * Resilient graphic-novel framed image container with fallback art.
 */
export function HeroComicFrame({
  src,
  alt,
  caption,
  aspectClassName = 'aspect-[16/9]',
  priority = false,
}: HeroComicFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="relative overflow-hidden rounded-xl comic-frame-media bg-[#071033]">
      <div className={`relative w-full ${aspectClassName} overflow-hidden bg-[#060E2B]`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071033] via-[#0D1C52] to-[#040A24] p-8 text-center halftone-dark">
            <LobryxMascotEmblem className="h-24 w-24 mb-4" />
            <p className="font-display text-lg font-bold text-white">{alt}</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A24]/55 via-transparent to-transparent"
        />
      </div>
      {caption && (
        <figcaption className="border-t border-[#1E3275]/80 bg-[#060D28] px-4 py-2.5 text-xs text-slate-300">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface ComicCardImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Fast-loading graphic-novel card artwork renderer with resilient SVG fallback.
 */
export function ComicCardImage({ src, alt, className = '' }: ComicCardImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071033] via-[#0E205C] to-[#040A24] p-5 text-center halftone-dark ${className}`}
      >
        <LobryxMascotEmblem className="h-14 w-14 mb-2" pose="laptop" />
        <p className="font-display text-xs font-semibold text-slate-200 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

interface ComicPanelRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ComicPanelReveal({ children, className = '', delay = 0 }: ComicPanelRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.22, delay: Math.min(delay, 0.12), ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MascotProps {
  className?: string;
  pose?: 'wave' | 'point' | 'laptop';
}

/**
 * Consistent Lobryx orange lobster mascot character illustration:
 * Brass aviator goggles on forehead, silver headphones around neck, dark navy tech hoodie, expressive eyes, warm confident grin.
 */
export function LobryxMascotEmblem({ className = 'h-20 w-20', pose = 'wave' }: MascotProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Lobryx Technologies orange lobster mascot"
    >
      <defs>
        <radialGradient id="lobryxShell" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFA23A" />
          <stop offset="55%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#C93E00" />
        </radialGradient>
        <linearGradient id="lobryxHoodie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B2E6B" />
          <stop offset="100%" stopColor="#091338" />
        </linearGradient>
        <linearGradient id="goggleGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7AEBFF" />
          <stop offset="100%" stopColor="#008CC9" />
        </linearGradient>
      </defs>

      {/* Background comic medallion */}
      <circle cx="90" cy="90" r="84" fill="#081238" stroke="#1E3275" strokeWidth="3" />
      <circle cx="90" cy="90" r="76" fill="none" stroke="#FF6B00" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Antennae */}
      <path d="M72 46 C52 24, 30 28, 22 46" stroke="#FF6B00" strokeWidth="5" strokeLinecap="round" />
      <path d="M72 46 C52 24, 30 28, 22 46" stroke="#040A24" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M108 46 C128 24, 150 28, 158 46" stroke="#FF6B00" strokeWidth="5" strokeLinecap="round" />
      <path d="M108 46 C128 24, 150 28, 158 46" stroke="#040A24" strokeWidth="1.5" strokeLinecap="round" />

      {/* Navy Tech Hoodie Torso */}
      <path
        d="M42 154 C44 122, 62 110, 90 110 C118 110, 136 122, 138 154 Z"
        fill="url(#lobryxHoodie)"
        stroke="#040A24"
        strokeWidth="3.5"
      />
      {/* Hoodie Zip & Collar */}
      <path d="M90 118 V154" stroke="#2BD4FF" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M68 112 L90 132 L112 112" fill="#E8F1FF" stroke="#040A24" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Silver Headphones Around Neck */}
      <path d="M60 112 C68 124, 112 124, 120 112" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
      <rect x="53" y="106" width="13" height="20" rx="5" fill="#94A3B8" stroke="#040A24" strokeWidth="2.5" />
      <rect x="114" y="106" width="13" height="20" rx="5" fill="#94A3B8" stroke="#040A24" strokeWidth="2.5" />

      {/* Head */}
      <ellipse cx="90" cy="78" rx="34" ry="32" fill="url(#lobryxShell)" stroke="#040A24" strokeWidth="3.5" />

      {/* Eyes */}
      <ellipse cx="77" cy="76" rx="7.5" ry="9" fill="#FFFFFF" stroke="#040A24" strokeWidth="2.5" />
      <ellipse cx="103" cy="76" rx="7.5" ry="9" fill="#FFFFFF" stroke="#040A24" strokeWidth="2.5" />
      <circle cx="78.5" cy="76" r="4" fill="#071033" />
      <circle cx="104.5" cy="76" r="4" fill="#071033" />
      <circle cx="80" cy="74" r="1.5" fill="#FFFFFF" />
      <circle cx="106" cy="74" r="1.5" fill="#FFFFFF" />

      {/* Warm Confident Smile */}
      <path d="M72 91 Q90 105 108 91" fill="#071033" stroke="#040A24" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M76 92 Q90 96 104 92" fill="#FFFFFF" />

      {/* Brass Aviator Goggles on Forehead */}
      <rect x="57" y="51" width="66" height="9" rx="4" fill="#1E293B" stroke="#040A24" strokeWidth="2" />
      <circle cx="75" cy="54" r="11" fill="url(#goggleGlass)" stroke="#D97706" strokeWidth="3.5" />
      <circle cx="105" cy="54" r="11" fill="url(#goggleGlass)" stroke="#D97706" strokeWidth="3.5" />
      <path d="M70 50 L76 48" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M100 50 L106 48" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

      {/* Pose-specific Claw Gesture */}
      {pose === 'wave' && (
        <g>
          <path
            d="M132 132 C146 122, 152 104, 146 92 C142 84, 134 90, 136 99 C130 92, 124 96, 126 105 C128 116, 124 126, 120 132 Z"
            fill="url(#lobryxShell)"
            stroke="#040A24"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      )}
      {pose === 'point' && (
        <g>
          <path
            d="M132 128 L158 118 C163 116, 162 109, 155 110 L138 114 C144 106, 138 100, 131 106 L122 120 Z"
            fill="url(#lobryxShell)"
            stroke="#040A24"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      )}
      {pose === 'laptop' && (
        <g>
          <path d="M62 136 L118 136 L124 156 L56 156 Z" fill="#CBD5E1" stroke="#040A24" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="90" cy="146" r="4" fill="#FF6B00" />
        </g>
      )}
    </svg>
  );
}

interface MascotCalloutBarProps {
  speakerTitle: string;
  message: string;
  pose?: 'wave' | 'point' | 'laptop';
  action?: React.ReactNode;
}

export function MascotGuideBanner({
  speakerTitle,
  message,
  pose = 'point',
  action,
}: MascotCalloutBarProps) {
  return (
    <div className="comic-panel-dark rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
      <div className="shrink-0">
        <LobryxMascotEmblem className="h-20 w-20 md:h-24 md:w-24" pose={pose} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-mono text-[#2BD4FF] mb-1.5">{speakerTitle}</p>
        <p className="text-base md:text-lg text-slate-100 leading-relaxed max-w-3xl">{message}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
