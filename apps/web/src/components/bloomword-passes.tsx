"use client";

import { useRef, useState } from "react";

const views = [
  ["Game", "Both wings follow the shoulders as the bat folds them over its face."],
  ["Wireframe", "Godot’s wireframe view shows the triangles in the wings and the landscape."],
  ["Body", "Hide the bat’s letters and face. The purple wings still fold."],
  ["Letters", "Two B’s, two A’s, two upside-down T’s, and a face made of type."],
] as const;

export function BloomwordPasses() {
  // One 2 × 2 recording keeps all four captures on exactly the same frame.
  const video = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  return (
    <figure className="not-prose mx-auto my-8 max-w-lg" aria-label="Inspect the bat animation">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-black">
        <video
          ref={video}
          aria-label={views[index][1]}
          src="/showcase/reels/bloomword-passes.mp4"
          poster="/showcase/reels/bloomword-passes.webp"
          preload="none"
          muted
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setError(true)}
          className="absolute left-0 top-0 h-[200%] w-[200%] max-w-none"
          style={{ transform: `translate(${index % 2 ? -50 : 0}%, ${index >= 2 ? -50 : 0}%)` }}
        />
      </div>
      <div role="group" aria-label="Render view" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {views.map(([label], i) => (
          <button
            key={label}
            type="button"
            onClick={() => setIndex(i)}
            aria-pressed={index === i}
            className="min-h-12 rounded-xl border border-current text-base font-semibold aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {label}
          </button>
        ))}
      </div>
      {error ? (
        <p role="status">Playback unavailable. You can still compare the stills.</p>
      ) : (
        <button
          type="button"
          className="mt-2 min-h-12 w-full rounded-xl bg-emerald-800 px-2 text-lg font-semibold text-white dark:bg-emerald-300 dark:text-slate-950"
          onClick={() => {
            const player = video.current;
            if (!player) return;
            if (player.paused) player.play().catch(() => setError(true));
            else player.pause();
          }}
        >
          {playing ? "Pause animation" : "Play animation"}
        </button>
      )}
      <figcaption className="mt-3 text-base leading-relaxed text-muted-foreground" aria-live="polite">
        {views[index][1]}
      </figcaption>
    </figure>
  );
}
