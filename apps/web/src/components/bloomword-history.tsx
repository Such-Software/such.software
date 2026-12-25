"use client";

import Image from "next/image";
import { useState } from "react";

const control = "min-h-12 rounded-xl border border-current text-base font-semibold aria-pressed:bg-foreground aria-pressed:text-background";
const caption = "mt-3 text-base leading-relaxed text-muted-foreground";

// Bloomword aa332493, Typograph 87db0e3. Same camera, debug_view 1 and 0.
export function AprilTree() {
  const [split, setSplit] = useState(47);
  const [zoom, setZoom] = useState(false);
  return (
    <figure id="april-tree" className="not-prose mx-auto my-8 scroll-mt-24">
      <div className="mb-2 flex justify-between gap-2 text-base font-semibold">
        <span>Raw scene</span><span>Lettering pass</span>
      </div>
      <div className="relative aspect-[8/5] overflow-hidden rounded-xl bg-slate-950 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:ring-offset-2">
        {[1, 0].map((mode) => (
          <div key={mode} className="absolute inset-0" style={{ clipPath: mode ? undefined : "inset(0 0 0 " + split + "%)" }}>
            <Image
              src={"/images/blog/bloomword-april-" + mode + ".webp"}
              alt={mode ? "The April prototype’s tree with balls of green foliage" : "The same tree drawn in rows of green and brown letters"}
              width={1152}
              height={720}
              unoptimized
              className="h-full w-full"
              style={zoom ? { transform: "scale(5)", transformOrigin: "46% 23%", imageRendering: "pixelated" } : undefined}
            />
          </div>
        ))}
        <div aria-hidden="true" style={{ left: split + "%" }} className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_4px_black]">
          <div className="absolute left-1/2 top-[77%] grid h-9 w-12 -translate-x-1/2 place-items-center rounded-full bg-white text-slate-950 shadow-md">
            <svg width="30" height="18" viewBox="0 0 30 18" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M10 3 4 9l6 6m10-12 6 6-6 6" />
            </svg>
          </div>
        </div>
        <input
          type="range" min="0" max="100" value={split}
          aria-label="Compare the April tree before and after lettering"
          aria-valuetext={split + "% raw scene, " + (100 - split) + "% lettering"}
          className="absolute inset-0 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
        />
      </div>
      <button type="button" className={control + " mt-3 w-full"} onClick={() => setZoom(!zoom)}>
        {zoom ? "Show the whole tree" : "Magnify the leaves ×5"}
      </button>
      <figcaption className={caption}>
        Drag across the tree to compare the two passes. We rebuilt the April 21 prototype and grew this tree with 16 words from A, E, P, R and Y.
      </figcaption>
    </figure>
  );
}

// Trace pixel (777, 270) in the 1280 × 640 June test. The camera is 0.75
// above a plane and 2.3 from a vertical capsule of radius 0.28 and height 3.
// This upward ray misses both surfaces. Match faa3e9c ray_march with scale 1.
function sampleRay() {
  const x = (777.5 - 640) * 1.3 / 1280;
  const y = (320 - 270.5) * 0.65 / 640;
  const length = Math.hypot(x, y, 1);
  const distances = [];
  for (let t = 0; t <= 100 && distances.length < 400;) {
    const z = t / length;
    const height = 0.75 + z * y;
    const trunk = Math.hypot(z * x, 2.3 - z, Math.max(0, height - 3)) - 0.28;
    const d = Math.min(trunk, height);
    const minimum = Math.min(0.02 + t * 0.005, 0.15);
    t += Math.min(Math.max(d, minimum), Math.max(4 * d, 0.02));
    distances.push(t);
  }
  return distances;
}

const samples = sampleRay();
const budgets = [32, 48, 64, 400];

export function JuneHorizon() {
  const [limit, setLimit] = useState(32);
  const steps = samples.slice(0, limit);
  const sky = steps[steps.length - 1] > 100;
  return (
    <figure id="june-horizon" className="not-prose mx-auto my-8 scroll-mt-24">
      <div className="overflow-hidden rounded-xl bg-slate-950 text-white">
        <div className="relative aspect-[2/1]">
          {budgets.map((n) => (
            <Image key={n} src={"/images/blog/bloomword-june-" + n + ".webp"}
              alt={n === 400 ? "A flat horizon behind a tree trunk" : "Striped orange ground curves above the dashed horizon near the trunk"}
              aria-hidden={n !== limit} width={1280} height={640} unoptimized
              className="absolute inset-0 h-full w-full" style={{ opacity: n === limit ? 1 : 0 }} />
          ))}
          <span aria-hidden="true" className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-2 ring-black"
            style={{ left: (777.5 / 1280 * 100) + "%", top: (270.5 / 640 * 100) + "%" }} />
        </div>
        <div className="p-4 text-base">
          <div role="status" className="flex flex-wrap items-center justify-between gap-x-2">
            <span>Ray at the dot</span>
            <strong className={sky ? "text-sky-300" : "text-orange-300"}>
              {steps.length} steps · {sky ? "Sky" : "Ground"}
            </strong>
          </div>
          <div aria-hidden="true" className="relative my-2 h-6 border-x border-white/60 bg-white/10">
            {steps.map((distance) => (
              <span key={distance} className="absolute inset-y-1 w-px bg-white" style={{ left: Math.min(distance, 100) + "%" }} />
            ))}
          </div>
          <div className="flex justify-between text-slate-300"><span>Camera</span><span>100 units</span></div>
        </div>
      </div>
      <div role="group" aria-label="Maximum steps per ray">
        <div className="mb-2 mt-3 text-base font-semibold">Maximum steps per ray</div>
        <div className="grid grid-cols-4 gap-2">
          {budgets.map((n) => (
            <button type="button" className={control} key={n} aria-pressed={limit === n} onClick={() => setLimit(n)}>{n}</button>
          ))}
        </div>
      </div>
      <figcaption className={caption}>
        The dashed line is the true horizon. Orange stripes mark sky pixels the shader called ground. Each tick below the picture marks one step along the ray at the white dot.
      </figcaption>
    </figure>
  );
}
