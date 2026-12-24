'use client';

import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';

type HoverVignetteProps = {
  /** WebM that plays on hover/focus (VP9-alpha for transparent overlays; plain VP9 for `fit="cover"` reels). */
  webm: string;
  /** Poster shown by default and whenever the video can't/shouldn't play (transparent PNG for overlays). */
  poster: string;
  /** Optional DARK-mode asset pair. Alpha vignettes are baked, so the ink/colour that reads on a light tile
   *  (dark outline) vanishes on a dark tile and vice-versa. When provided, these are used in dark mode. */
  webmDark?: string;
  posterDark?: string;
  /** Optional opaque H.264 fallback (for `fit="cover"` reels): lets Safari-family browsers, which cannot
   *  decode VP9, still play the clip. Pointless for alpha overlays (H.264 carries no alpha). */
  mp4?: string;
  /** contain (default): transparent overlay letterboxed over the tile art. cover: an opaque reel that
   *  FILLS the tile (no padding); the poster is the tile art. */
  fit?: 'contain' | 'cover';
  /** Buffer a small opaque reel as its tile approaches the viewport. */
  warmOnApproach?: boolean;
  className?: string;
};

/**
 * A perf-safe, purely-additive hover "vignette": a video that plays over (or as) a tile's
 * art when the tile is hovered or keyboard-focused, then resets to the poster on
 * leave/blur. The studio's motion budget, applied to the bento tiles:
 *
 *  - Poster-first: the `poster` paints immediately; for `contain` overlays it is a
 *    transparent RGBA PNG so the overlay is INVISIBLE by default and the tile's own art
 *    shows through untouched. For `cover` reels the poster IS the tile art.
 *  - Standard reels load on play. A small featured reel can opt into a one-time
 *    warmup near the viewport unless reduced motion or data saving is enabled.
 *  - Trigger is hover AND focus-within of the interactive tile (the `.bento-item`
 *    ancestor link), so keyboard users get the same effect. Pause + reset to the poster
 *    on mouseleave / blur.
 *  - NO-HOVER DEVICES (phones/tablets, `(hover: none)`): hover can never fire, so the
 *    tile plays while it is substantially on screen (IntersectionObserver ≥ 0.5) and
 *    resets when it scrolls away. Same deferred download: nothing loads until the tile
 *    is actually seen.
 *  - `prefers-reduced-motion`: no listeners, no observer; the video never downloads and
 *    never plays. The poster is the whole experience.
 *  - Codec gate: play() is skipped unless the browser reports it can decode one of the
 *    provided sources (VP9 webm, or the optional H.264 mp4 for `cover` reels). Safari
 *    cannot decode VP9-alpha, so overlay tiles degrade to the transparent poster there,
 *    never a broken or opaque box.
 *  - `pointer-events-none` + `aria-hidden`: decorative; never blocks the tile's link or
 *    steals focus, and adds no layout (absolutely positioned, inset-0).
 */
export function HoverVignette({
  webm,
  poster,
  webmDark,
  posterDark,
  mp4,
  warmOnApproach = false,
  fit = 'contain',
  className,
}: HoverVignetteProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setAllowMotion(!reduced.matches);
    sync();
    setMounted(true);
    reduced.addEventListener('change', sync);
    return () => reduced.removeEventListener('change', sync);
  }, []);

  // Pick the theme-matched asset (falls back to the light pair until mounted / when no dark asset is given).
  const isDark = mounted && resolvedTheme === 'dark';
  const activeWebm = isDark && webmDark ? webmDark : webm;
  const activePoster = isDark && posterDark ? posterDark : poster;

  useEffect(() => {
    if (!allowMotion) return;
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    const canDecode = () =>
      !!video.canPlayType('video/webm; codecs="vp9"') || (!!mp4 && !!video.canPlayType('video/mp4'));

    let warmup: IntersectionObserver | undefined;
    if (warmOnApproach) {
      const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      const conserve = network?.saveData || network?.effectiveType?.includes('2g') ||
        matchMedia('(prefers-reduced-data: reduce)').matches;
      if (!conserve && canDecode()) {
        warmup = new IntersectionObserver(([entry], observer) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          // The browser chooses a single codec. Never load() over a play in progress.
          if (video.paused && video.readyState === 0) video.preload = 'auto';
        }, { rootMargin: '180px 0px' });
        warmup.observe(wrap);
      }
    }

    const play = () => {
      if (!canDecode()) return;
      // play() on a preload="none" element kicks off the deferred fetch, then plays once
      // buffered. Swallow the rejection browsers throw when a quick blur/leave pause()
      // interrupts an in-flight play().
      video.play().catch(() => {});
    };
    const stop = () => {
      video.pause();
      // Snap back to frame 0 (the rest state) so the tile art shows cleanly again.
      try {
        if (warmOnApproach) {
          // Preserve the buffer for the next hover. The still covers the paused video.
          video.style.opacity = '0';
          if (video.readyState > 0) video.currentTime = 0;
        } else if (wrap.closest('[data-feature]')) {
          // On these reels the resting image is a key moment inside the shot.
          video.load();
        } else {
          video.currentTime = 0;
        }
      } catch {
        /* not yet loaded: nothing to reset */
      }
    };

    // No-hover devices: play while substantially on screen instead of on hover.
    if (window.matchMedia('(hover: none)').matches) {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio >= 0.5) play();
          else stop();
        },
        { threshold: 0.5 },
      );
      io.observe(wrap);
      return () => {
        warmup?.disconnect();
        io.disconnect();
        video.pause();
      };
    }

    // The focusable/hoverable element is the tile link (an ancestor). focusin/focusout
    // bubble from it, and mouseenter/mouseleave cover pointer hover over the whole card.
    const trigger: HTMLElement =
      (wrap.closest('.bento-item, [data-feature]') as HTMLElement | null) ?? (wrap.parentElement as HTMLElement) ?? wrap;

    if (warmOnApproach && trigger.matches(':hover, :focus-within')) play();
    trigger.addEventListener('mouseenter', play);
    trigger.addEventListener('mouseleave', stop);
    trigger.addEventListener('focusin', play);
    trigger.addEventListener('focusout', stop);
    return () => {
      warmup?.disconnect();
      trigger.removeEventListener('mouseenter', play);
      trigger.removeEventListener('mouseleave', stop);
      trigger.removeEventListener('focusin', play);
      trigger.removeEventListener('focusout', stop);
      video.pause();
    };
  }, [allowMotion, activeWebm, mp4, warmOnApproach]);

  return (
    <div
      ref={wrapRef}
      style={warmOnApproach ? { background: `center / cover url("${activePoster}")` } : undefined}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[15] ${className ?? ''}`}
    >
      <video
        key={activeWebm}
        ref={videoRef}
        onPlaying={warmOnApproach ? e => { if (!e.currentTarget.paused) e.currentTarget.style.opacity = '1'; } : undefined}
        className={fit === 'cover' ? 'h-full w-full object-cover' : 'h-full w-full object-contain p-2'}
        poster={activePoster}
        muted
        loop
        playsInline
        preload="none"
        tabIndex={-1}
      >
        <source src={activeWebm} type='video/webm; codecs="vp9"' />
        {mp4 && <source src={mp4} type="video/mp4" />}
      </video>
    </div>
  );
}
