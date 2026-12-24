"use client";

import Image from "next/image";
import { useState } from "react";

export function ParticleComparison() {
  const [angle, setAngle] = useState(45);
  const center = angle === 45 ? "bright" : "dark";
  return (
    <figure className="not-prose mx-auto max-w-lg my-8">
      <div className="relative overflow-hidden rounded-xl bg-[#071321]">
        {[45, 135].map((a) => (
          <Image
            key={a}
            src={`/images/blog/analyzer-${a}.webp`}
            unoptimized
            width={1073}
            height={854}
            alt=""
            className={a === 45 ? "block w-full" : "absolute inset-0 w-full"}
            style={{ visibility: a === angle ? "visible" : "hidden" }}
          />
        ))}
      </div>
      <div
        role="group"
        aria-label="Compare analyzer angles"
        className="my-4 flex justify-center gap-2"
      >
        {[45, 135].map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAngle(a)}
            aria-pressed={a === angle}
            className="min-h-12 flex-1 border border-current rounded-full text-lg font-semibold aria-pressed:bg-foreground aria-pressed:text-background"
          >
            {a}°
          </button>
        ))}
      </div>
      <figcaption aria-live="polite" className="text-base leading-relaxed">
        At {angle}° the center is <strong>{center}</strong>. The simulated rate
        drops from 30 to 15 detections per second.
      </figcaption>
    </figure>
  );
}
