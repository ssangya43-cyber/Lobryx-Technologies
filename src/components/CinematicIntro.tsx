import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { LobryxLogo, LobryxMascotEmblem } from './LobryxArtwork';

interface CinematicIntroProps {
  onComplete?: () => void;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  width: number;
}

interface SplashDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface BoltSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
}

interface ActiveBolt {
  segments: BoltSegment[];
  alpha: number;
  originX: number;
  originY: number;
}

interface StormAudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  rainGain: GainNode;
  triggerThunder: (intensity?: number) => void;
  fadeOutAndClose: () => void;
}

let introPlayedThisLoad = false;

function createStormAudio(): StormAudioEngine | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.85, ctx.currentTime + 0.45);
    masterGain.connect(ctx.destination);

    // 1. Continuous heavy rain bed using sculpted pink-ish noise buffer
    const bufferSize = ctx.sampleRate * 3;
    const rainBuffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = rainBuffer.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.153852;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.095;
        b6 = white * 0.115926;
      }
    }

    const rainSource = ctx.createBufferSource();
    rainSource.buffer = rainBuffer;
    rainSource.loop = true;

    const rainBodyFilter = ctx.createBiquadFilter();
    rainBodyFilter.type = 'bandpass';
    rainBodyFilter.frequency.setValueAtTime(1150, ctx.currentTime);
    rainBodyFilter.Q.setValueAtTime(0.55, ctx.currentTime);

    const rainHissFilter = ctx.createBiquadFilter();
    rainHissFilter.type = 'highshelf';
    rainHissFilter.frequency.setValueAtTime(3400, ctx.currentTime);
    rainHissFilter.gain.setValueAtTime(5.5, ctx.currentTime);

    const rainGain = ctx.createGain();
    rainGain.gain.setValueAtTime(0.46, ctx.currentTime);

    rainSource.connect(rainBodyFilter);
    rainBodyFilter.connect(rainHissFilter);
    rainHissFilter.connect(rainGain);
    rainGain.connect(masterGain);
    rainSource.start();

    // 2. Procedural thunder crack + rolling sub-bass rumble
    const triggerThunder = (intensity = 1) => {
      if (ctx.state === 'closed') return;
      const now = ctx.currentTime;

      // Sharp electric lightning crack transient
      const crackLen = Math.floor(ctx.sampleRate * 0.24);
      const crackBuf = ctx.createBuffer(1, crackLen, ctx.sampleRate);
      const crackData = crackBuf.getChannelData(0);
      for (let i = 0; i < crackLen; i += 1) {
        const env = Math.pow(1 - i / crackLen, 2.8);
        crackData[i] = (Math.random() * 2 - 1) * env;
      }
      const crackSrc = ctx.createBufferSource();
      crackSrc.buffer = crackBuf;

      const crackFilter = ctx.createBiquadFilter();
      crackFilter.type = 'bandpass';
      crackFilter.frequency.setValueAtTime(1900, now);
      crackFilter.Q.setValueAtTime(0.8, now);

      const crackGain = ctx.createGain();
      crackGain.gain.setValueAtTime(0.55 * intensity, now);
      crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      crackSrc.connect(crackFilter);
      crackFilter.connect(crackGain);
      crackGain.connect(masterGain);
      crackSrc.start(now);

      // Deep rolling thunder clap & decay
      const rumbleLen = Math.floor(ctx.sampleRate * 2.5);
      const rumbleBuf = ctx.createBuffer(2, rumbleLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const data = rumbleBuf.getChannelData(ch);
        let lastOut = 0;
        for (let i = 0; i < rumbleLen; i += 1) {
          const white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.035 * white) / 1.035;
          const t = i / ctx.sampleRate;
          const swell = Math.sin(t * 7.5) * 0.25 + 0.75;
          const decay = Math.exp(-t * 1.15);
          data[i] = lastOut * 5.2 * decay * swell;
        }
      }

      const rumbleSrc = ctx.createBufferSource();
      rumbleSrc.buffer = rumbleBuf;

      const rumbleFilter = ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.setValueAtTime(240, now + 0.04);
      rumbleFilter.frequency.exponentialRampToValueAtTime(52, now + 2.3);

      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.001, now);
      rumbleGain.gain.linearRampToValueAtTime(0.92 * intensity, now + 0.09);
      rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 2.45);

      rumbleSrc.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(masterGain);
      rumbleSrc.start(now + 0.03);
    };

    const fadeOutAndClose = () => {
      if (ctx.state === 'closed') return;
      try {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.001), now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        window.setTimeout(() => {
          try {
            rainSource.stop();
          } catch {
            // ignore already stopped
          }
          void ctx.close().catch(() => {});
        }, 380);
      } catch {
        void ctx.close().catch(() => {});
      }
    };

    return { ctx, masterGain, rainGain, triggerThunder, fadeOutAndClose };
  } catch {
    return null;
  }
}

function generateBolt(startX: number, startY: number, endY: number, spread = 110): ActiveBolt {
  const segments: BoltSegment[] = [];
  let curX = startX;
  let curY = startY;
  const steps = 14;
  const stepY = (endY - startY) / steps;

  for (let i = 0; i < steps; i += 1) {
    const nextY = curY + stepY * (0.75 + Math.random() * 0.5);
    const nextX = curX + (Math.random() - 0.5) * spread;
    segments.push({ x1: curX, y1: curY, x2: nextX, y2: nextY, width: 3.4 - i * 0.14 });

    // Add forked secondary branches off main bolt
    if (i > 1 && i < steps - 3 && Math.random() < 0.45) {
      let bx = nextX;
      let by = nextY;
      const dir = Math.random() < 0.5 ? -1 : 1;
      const branchSteps = 3 + Math.floor(Math.random() * 3);
      for (let b = 0; b < branchSteps; b += 1) {
        const nbx = bx + dir * (16 + Math.random() * 34);
        const nby = by + 18 + Math.random() * 28;
        segments.push({ x1: bx, y1: by, x2: nbx, y2: nby, width: 1.6 - b * 0.22 });
        bx = nbx;
        by = nby;
      }
    }

    curX = nextX;
    curY = nextY;
  }

  return { segments, alpha: 1, originX: startX, originY: startY };
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => !introPlayedThisLoad);
  const [soundState, setSoundState] = useState<'active' | 'blocked' | 'muted'>('blocked');
  const [flashBoost, setFlashBoost] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<StormAudioEngine | null>(null);
  const triggerStrikeRef = useRef<((xRatio?: number, intensity?: number) => void) | null>(null);
  const autoDismissTimerRef = useRef<number | null>(null);
  const dismissedRef = useRef(false);

  const handleDismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    introPlayedThisLoad = true;
    if (autoDismissTimerRef.current !== null) {
      window.clearTimeout(autoDismissTimerRef.current);
      autoDismissTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.fadeOutAndClose();
      audioRef.current = null;
    }
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  // Initialize Storm Audio Engine and attempt automatic playback
  useEffect(() => {
    if (!visible || prefersReduced) return;

    const engine = createStormAudio();
    audioRef.current = engine;

    if (engine) {
      engine.ctx
        .resume()
        .then(() => {
          if (engine.ctx.state === 'running') {
            setSoundState('active');
          } else {
            setSoundState('blocked');
          }
        })
        .catch(() => {
          setSoundState('blocked');
        });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.fadeOutAndClose();
        audioRef.current = null;
      }
    };
  }, [visible, prefersReduced]);

  // Auto-unlock audio on first pointer interaction anywhere on the overlay if autoplay was blocked
  const ensureSoundRunning = useCallback(
    (triggerInstantStrike = false) => {
      const engine = audioRef.current;
      if (!engine) return;
      if (soundState === 'muted') return;

      engine.ctx
        .resume()
        .then(() => {
          if (engine.ctx.state === 'running') {
            setSoundState('active');
            if (triggerInstantStrike) {
              triggerStrikeRef.current?.(0.28 + Math.random() * 0.44, 1);
            }
          }
        })
        .catch(() => {});
    },
    [soundState]
  );

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const engine = audioRef.current;
    if (!engine) return;

    if (soundState === 'active') {
      engine.masterGain.gain.setTargetAtTime(0.0001, engine.ctx.currentTime, 0.08);
      setSoundState('muted');
    } else {
      engine.ctx
        .resume()
        .then(() => {
          engine.masterGain.gain.setTargetAtTime(0.85, engine.ctx.currentTime, 0.08);
          setSoundState('active');
          triggerStrikeRef.current?.(0.32 + Math.random() * 0.36, 1);
          if (autoDismissTimerRef.current !== null) {
            window.clearTimeout(autoDismissTimerRef.current);
          }
          autoDismissTimerRef.current = window.setTimeout(() => {
            handleDismiss();
          }, 3000);
        })
        .catch(() => {});
    }
  };

  // Heavy rain + storm clouds + procedural branching lightning canvas loop
  useEffect(() => {
    if (!visible || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Populate 3 parallax layers of heavy rain streaks
    const rainCount = Math.min(280, Math.max(150, Math.floor(width * 0.22)));
    const drops: RainDrop[] = Array.from({ length: rainCount }, (_, i) => {
      const layer = i % 3; // 0 = far, 1 = mid, 2 = foreground heavy streaks
      return {
        x: Math.random() * (width + 260) - 130,
        y: Math.random() * height,
        len: layer === 2 ? 32 + Math.random() * 22 : layer === 1 ? 20 + Math.random() * 14 : 12 + Math.random() * 8,
        speed: layer === 2 ? 26 + Math.random() * 10 : layer === 1 ? 18 + Math.random() * 7 : 12 + Math.random() * 5,
        alpha: layer === 2 ? 0.55 : layer === 1 ? 0.34 : 0.18,
        width: layer === 2 ? 1.8 : layer === 1 ? 1.15 : 0.75,
      };
    });

    const splashes: SplashDrop[] = [];
    const activeBolts: ActiveBolt[] = [];
    let sheetFlash = 0;
    let cloudDrift = 0;

    // Volumetric cloud puffs anchored along the upper storm deck
    const clouds = Array.from({ length: 16 }, (_, idx) => ({
      x: (idx / 15) * (width + 320) - 160,
      y: 26 + (idx % 3) * 34 + Math.random() * 24,
      r: 115 + (idx % 4) * 42,
      speed: 0.22 + (idx % 3) * 0.14,
      shade: idx % 2 === 0 ? '#0D1940' : '#132357',
    }));

    const triggerLightning = (xRatio = 0.25 + Math.random() * 0.5, intensity = 1) => {
      const startX = width * xRatio;
      const startY = Math.min(130, height * 0.16);
      const endY = height * (0.68 + Math.random() * 0.24);
      activeBolts.push(generateBolt(startX, startY, endY, 105));
      sheetFlash = Math.min(1, 0.78 * intensity);
      setFlashBoost(intensity);
      window.setTimeout(() => setFlashBoost(0), 170);

      const engine = audioRef.current;
      if (engine && engine.ctx.state === 'running') {
        engine.triggerThunder(intensity);
      }
    };

    triggerStrikeRef.current = triggerLightning;

    // Choreographed storm sequence: Strike 1 reveals Logo, Strike 2 reveals Mascot + Headline
    const t1 = window.setTimeout(() => triggerLightning(0.24, 1.0), 380);
    const t2 = window.setTimeout(() => triggerLightning(0.76, 0.92), 1450);
    const t3 = window.setTimeout(() => triggerLightning(0.48, 0.65), 2550);

    let rafId = 0;
    const render = () => {
      cloudDrift += 0.35;

      // Sky background gradient with subtle sheet-lightning ambient glow
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#020618');
      sky.addColorStop(0.42, '#050E2E');
      sky.addColorStop(1, '#08153E');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      if (sheetFlash > 0.01) {
        const flashGrad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.14,
          20,
          width * 0.5,
          height * 0.28,
          Math.max(width, height) * 0.78
        );
        flashGrad.addColorStop(0, `rgba(175, 240, 255, ${(sheetFlash * 0.48).toFixed(3)})`);
        flashGrad.addColorStop(0.45, `rgba(43, 212, 255, ${(sheetFlash * 0.22).toFixed(3)})`);
        flashGrad.addColorStop(1, 'rgba(4, 10, 36, 0)');
        ctx.fillStyle = flashGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw drifting brooding storm clouds along the top canopy
      for (const c of clouds) {
        const cx = ((c.x + cloudDrift * c.speed + width + 420) % (width + 420)) - 210;
        const grad = ctx.createRadialGradient(cx, c.y, c.r * 0.12, cx, c.y, c.r);
        if (sheetFlash > 0.08) {
          grad.addColorStop(0, `rgba(145, 224, 255, ${(0.18 + sheetFlash * 0.38).toFixed(3)})`);
          grad.addColorStop(0.55, 'rgba(22, 42, 98, 0.85)');
          grad.addColorStop(1, 'rgba(4, 10, 36, 0)');
        } else {
          grad.addColorStop(0, c.shade);
          grad.addColorStop(0.6, 'rgba(10, 20, 52, 0.78)');
          grad.addColorStop(1, 'rgba(4, 10, 36, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render active forked lightning bolts with glowing cyan aura + bright white core
      for (let i = activeBolts.length - 1; i >= 0; i -= 1) {
        const bolt = activeBolts[i];
        // Cloud burst illumination right at strike origin
        const originGlow = ctx.createRadialGradient(
          bolt.originX,
          bolt.originY,
          8,
          bolt.originX,
          bolt.originY,
          220
        );
        originGlow.addColorStop(0, `rgba(225, 250, 255, ${(bolt.alpha * 0.85).toFixed(3)})`);
        originGlow.addColorStop(0.4, `rgba(43, 212, 255, ${(bolt.alpha * 0.35).toFixed(3)})`);
        originGlow.addColorStop(1, 'rgba(43, 212, 255, 0)');
        ctx.fillStyle = originGlow;
        ctx.beginPath();
        ctx.arc(bolt.originX, bolt.originY, 220, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const seg of bolt.segments) {
          // Outer electric cyan glow
          ctx.strokeStyle = `rgba(43, 212, 255, ${(bolt.alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = seg.width * 3.8;
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();

          // Inner blazing white lightning filament
          ctx.strokeStyle = `rgba(255, 255, 255, ${bolt.alpha.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.9, seg.width);
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }
        ctx.restore();

        bolt.alpha -= 0.055;
        if (bolt.alpha <= 0) {
          activeBolts.splice(i, 1);
        }
      }

      // Draw slanted heavy rain streaks
      const windX = -5.4;
      ctx.lineCap = 'round';
      for (const d of drops) {
        const boost = sheetFlash * 0.28;
        ctx.strokeStyle = `rgba(186, 232, 255, ${Math.min(0.92, d.alpha + boost).toFixed(3)})`;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + windX * (d.len / 22), d.y + d.len);
        ctx.stroke();

        d.x += windX * (d.speed / 18);
        d.y += d.speed;

        if (d.y > height + 10) {
          if (splashes.length < 48 && Math.random() < 0.24) {
            splashes.push({
              x: d.x,
              y: height - 4 - Math.random() * 16,
              vx: (Math.random() - 0.5) * 3.2,
              vy: -1.6 - Math.random() * 2.4,
              life: 0,
              maxLife: 12 + Math.random() * 8,
            });
          }
          d.y = -d.len - Math.random() * 90;
          d.x = Math.random() * (width + 260) - 60;
        }
      }

      // Draw subtle ground rain splashes
      for (let i = splashes.length - 1; i >= 0; i -= 1) {
        const s = splashes[i];
        const ratio = 1 - s.life / s.maxLife;
        ctx.fillStyle = `rgba(145, 224, 255, ${(ratio * 0.45).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.28;
        s.life += 1;
        if (s.life >= s.maxLife) {
          splashes.splice(i, 1);
        }
      }

      sheetFlash *= 0.87;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      triggerStrikeRef.current = null;
    };
  }, [visible, prefersReduced]);

  // Automatic smooth cinematic reveal into homepage
  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      handleDismiss();
      return;
    }
    autoDismissTimerRef.current = window.setTimeout(() => {
      handleDismiss();
    }, 4200);
    return () => {
      if (autoDismissTimerRef.current !== null) {
        window.clearTimeout(autoDismissTimerRef.current);
        autoDismissTimerRef.current = null;
      }
    };
  }, [visible, prefersReduced, handleDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Lobryx Technologies cinematic storm opening sequence"
          onClick={() => ensureSoundRunning(true)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#020618] px-6 select-none"
        >
          {/* Full-Viewport Heavy Rain, Storm Clouds & Branching Lightning Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Subtle Comic Halftone Atmospheric Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(2,6,24,0.82)_100%)]"
          />

          {/* Foreground Brand & Mascot Reveal */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              ensureSoundRunning(false);
            }}
            className="relative z-10 max-w-2xl w-full flex flex-col items-center text-center"
          >
            {/* Official Lobryx Logo struck by electric rim illumination */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                filter:
                  flashBoost > 0
                    ? 'drop-shadow(0 0 36px rgba(124,235,255,0.95))'
                    : 'drop-shadow(0 0 18px rgba(43,212,255,0.35))',
              }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7 flex justify-center"
            >
              <LobryxLogo variant="intro" />
            </motion.div>

            {/* Mascot & Headline Card emerging through the storm */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-[#2BD4FF]/40 bg-[#061033]/88 backdrop-blur-md p-5 sm:p-6 shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
            >
              <LobryxMascotEmblem className="h-20 w-20 sm:h-24 sm:w-24 shrink-0" pose="wave" />
              <div className="text-center sm:text-left">
                <p className="text-xs font-mono text-[#2BD4FF] mb-1">
                  Lobryx Technologies · Entering the Storm
                </p>
                <p className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
                  We Don&apos;t Just Build Digital. We Build{' '}
                  <span className="text-[#FF6B00]">What&apos;s Next.</span>
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                  Web Engineering · Shopify &amp; POD · AI Automation · Marketing &amp; Branding
                </p>
              </div>
            </motion.div>

            {/* Action Controls: Storm Audio Toggle + Enter Website */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.32 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={handleToggleSound}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  soundState === 'active'
                    ? 'border-[#2BD4FF]/60 bg-[#08194A]/90 text-[#7CEBFF] hover:border-[#2BD4FF]'
                    : 'border-[#FF6B00]/75 bg-[#1B1230]/90 text-white hover:bg-[#FF6B00]'
                }`}
              >
                {soundState === 'active' ? (
                  <>
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>Storm Sound On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                    <span>{soundState === 'muted' ? 'Unmute Storm Sound' : 'Enable Storm Sound'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDismiss();
                }}
                className="rounded-lg bg-[#FF6B00] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#E55A00] transition-colors shadow-lg"
              >
                Enter Website
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
