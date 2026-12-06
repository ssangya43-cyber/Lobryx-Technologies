import { ALL_PRELOAD_IMAGES } from '../config/siteConfig';

let preloaded = false;

/**
 * Silently warms browser image cache during idle time so every page switch
 * and card visual displays with zero network wait.
 */
export function warmImageCache(): void {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;

  const loadAll = () => {
    for (const src of ALL_PRELOAD_IMAGES) {
      const img = new Image();
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.src = src;
    }
  };

  const ric = (
    window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    }
  ).requestIdleCallback;

  if (typeof ric === 'function') {
    ric(loadAll, { timeout: 1200 });
  } else {
    globalThis.setTimeout(loadAll, 200);
  }
}
