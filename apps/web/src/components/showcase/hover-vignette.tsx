"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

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
  fit?: "contain" | "cover";
  /** Buffer a small opaque reel as its tile approaches the viewport. */
  warmOnApproach?: boolean;
  /** Silent image sequence used only if the browser blocks or stalls playback. */
  motionFallback?: string;
  className?: string;
};

/** Decorative motion on hover, keyboard focus, or in view on touch.
 * Keep the static poster whenever reduced motion is requested.
 */
export function HoverVignette({
  webm,
  poster,
  webmDark,
  posterDark,
  mp4,
  warmOnApproach = false,
  motionFallback,
  fit = "contain",
  className,
}: HoverVignetteProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAllowMotion(!reduced.matches);
    sync();
    setMounted(true);
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

  // Pick the theme-matched asset (falls back to the light pair until mounted / when no dark asset is given).
  const isDark = mounted && resolvedTheme === "dark";
  const activeWebm = isDark && webmDark ? webmDark : webm;
  const activePoster = isDark && posterDark ? posterDark : poster;

  useEffect(() => {
    if (!allowMotion) return;
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    const canDecode = () =>
      !!video.canPlayType('video/webm; codecs="vp9"') ||
      (!!mp4 && !!video.canPlayType("video/mp4"));

    let warmup: IntersectionObserver | undefined;
    if (warmOnApproach) {
      const network = (
        navigator as Navigator & {
          connection?: { saveData?: boolean; effectiveType?: string };
        }
      ).connection;
      const conserve =
        network?.saveData ||
        network?.effectiveType?.includes("2g") ||
        matchMedia("(prefers-reduced-data: reduce)").matches;
      if (!conserve && canDecode()) {
        warmup = new IntersectionObserver(
          ([entry], observer) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            // The browser chooses a single codec. Never load() over a play in progress.
            if (video.paused && video.readyState === 0) video.preload = "auto";
          },
          { rootMargin: "180px 0px" },
        );
        warmup.observe(wrap);
      }
    }

    const trigger =
      wrap.closest<HTMLElement>(".bento-item, [data-feature]") ?? wrap;
    const touch = matchMedia("(hover: none)");
    let visible = false;
    let active = false;
    let failed = false;
    let generation = 0;
    let timer: number | undefined;
    let frame: number | undefined;

    function clearWatch() {
      window.clearTimeout(timer);
      if (frame !== undefined) video?.cancelVideoFrameCallback(frame);
      frame = undefined;
    }

    // A resolved play() does not guarantee that frames keep reaching the display.
    const showFallback = () => {
      if (!active || !motionFallback) return;
      failed = true;
      clearWatch();
      video.pause();
      setFallback(true);
    };

    const start = () => {
      const attempt = ++generation;
      if (failed || !canDecode()) return showFallback();
      video.muted = true;
      if (motionFallback) {
        let lastProgress = performance.now();
        let lastTime = video.currentTime;
        const decoded = () => {
          if (attempt !== generation || failed) return;
          if (video.style.opacity === "0") video.style.opacity = "1";
          lastProgress = performance.now();
          frame = video.requestVideoFrameCallback(decoded);
        };
        if (typeof video.requestVideoFrameCallback === "function") {
          frame = video.requestVideoFrameCallback(decoded);
        }
        const check = () => {
          if (attempt !== generation || failed) return;
          if (frame === undefined && video.currentTime !== lastTime) {
            lastProgress = performance.now();
            lastTime = video.currentTime;
          }
          if (performance.now() - lastProgress >= 1500) return showFallback();
          timer = window.setTimeout(check, 500);
        };
        timer = window.setTimeout(check, 1500);
      }
      video.play().catch(() => {
        // An earlier play can reject after the pointer has left and come back.
        if (attempt === generation) showFallback();
      });
    };

    const stop = () => {
      ++generation;
      clearWatch();
      setFallback(false);
      video.pause();
      if (warmOnApproach) {
        video.style.opacity = "0";
      } else if (trigger.hasAttribute("data-feature")) {
        video.load();
        return;
      }
      if (video.readyState > 0) video.currentTime = 0;
    };

    const sync = () => {
      const wanted =
        !document.hidden &&
        (trigger.matches(":focus-within") ||
          (touch.matches ? visible : trigger.matches(":hover")));
      if (wanted === active) return;
      active = wanted;
      if (active) start();
      else stop();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.5;
        sync();
      },
      { threshold: 0.5 },
    );
    observer.observe(wrap);
    const events = ["mouseenter", "mouseleave", "focusin", "focusout"];
    events.forEach((name) => trigger.addEventListener(name, sync));
    touch.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      warmup?.disconnect();
      observer.disconnect();
      events.forEach((name) => trigger.removeEventListener(name, sync));
      touch.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      active = false;
      stop();
    };
  }, [allowMotion, activeWebm, mp4, warmOnApproach, motionFallback]);

  return (
    <div
      ref={wrapRef}
      style={
        warmOnApproach
          ? { background: `center / cover url("${activePoster}")` }
          : undefined
      }
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[15] ${className ?? ""}`}
    >
      <video
        key={activeWebm}
        ref={videoRef}
        onPlaying={
          warmOnApproach
            ? (e) => {
                if (!e.currentTarget.paused)
                  e.currentTarget.style.opacity = "1";
              }
            : undefined
        }
        className={
          fit === "cover"
            ? "h-full w-full object-cover"
            : "h-full w-full object-contain p-2"
        }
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
      {allowMotion && fallback && motionFallback && (
        <div
          data-motion-fallback=""
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${motionFallback}")` }}
        />
      )}
    </div>
  );
}
