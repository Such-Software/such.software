"use client";

import { useState } from "react";

// Forest biome tiers, in play order. Flatten depth and stagger the tips to separate nearby labels.
const heights = [0.66, 0.46, 0.84, 0.34];

function height(index: number) {
  return heights[Math.floor(index / 2)] + (index % 2 ? 0.075 : 0);
}

export function BranchLayout() {
  const [count, setCount] = useState(1);
  const full = count === heights.length * 2;
  return (
    <figure className="not-prose mx-auto my-8 max-w-sm">
      <svg
        viewBox="0 0 300 300"
        className="w-full rounded-2xl bg-[#122b31]"
        aria-hidden="true"
      >
        <path
          d="M95 277H205M150 277V45"
          fill="none"
          stroke="#d7ae82"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="150" cy="45" r="19" fill="#a8dc86" />
        {Array.from({ length: count }, (_, i) => {
          const left = i % 2 === 1;
          const reach = [100, 84, 78, 120][Math.floor(i / 2)];
          const x = 150 + (left ? -reach : reach);
          const y = 277 - 232 * height(i);
          const color = i === count - 1 ? "#ffd673" : "#a8dc86";
          return (
            <g key={i}>
              <line
                x1="150"
                y1={y}
                x2={x}
                y2={y - 34}
                stroke={color}
                strokeWidth="7"
              />
              <circle cx={x} cy={y - 34} r="18" fill={color} />
              <text
                x={x}
                y={y - 27}
                fill="#122b31"
                textAnchor="middle"
                fontSize="21"
                fontWeight="700"
              >
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <button
        type="button"
        className="my-4 w-full rounded-full border border-current min-h-12 text-lg font-semibold hover:bg-foreground hover:text-background"
        onClick={() => setCount(full ? 1 : count + 1)}
      >
        {full ? "Start over" : "Add branch " + (count + 1)}
      </button>
      <figcaption aria-live="polite" className="text-base">
        Branch {count} of 8 grows on the {count % 2 ? "right" : "left"},{" "}
        {Math.round(100 * height(count - 1))}% up the trunk. Diagram viewed from
        the front.
      </figcaption>
    </figure>
  );
}
