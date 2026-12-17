"use client";

import { useEffect, useState } from "react";
import { SCORE_MAX, SCORE_MIN, TONE_COLORS, clampFraction, type Tone } from "@/lib/score";

const RADIUS = 96;
const LENGTH = Math.PI * RADIUS;

interface ScoreDialProps {
  score: number | null;
  tone?: Tone;
}

export function ScoreDial({ score, tone }: ScoreDialProps) {
  const target = score === null ? 0 : clampFraction(score);
  const [fraction, setFraction] = useState(0);

  // Start from empty, then animate to the value once painted.
  useEffect(() => {
    const id = requestAnimationFrame(() => setFraction(target));
    return () => cancelAnimationFrame(id);
  }, [target]);

  const color = tone ? TONE_COLORS[tone] : "#d6dfdd";
  const label =
    score === null
      ? "No score yet"
      : `Score ${score.toFixed(2)} on a scale of ${SCORE_MIN} to ${SCORE_MAX}`;

  return (
    <svg viewBox="0 0 240 156" role="img" aria-label={label} className="mx-auto w-full max-w-[300px]">
      <path
        d="M 24 120 A 96 96 0 0 1 216 120"
        fill="none"
        stroke="#e3efed"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M 24 120 A 96 96 0 0 1 216 120"
        fill="none"
        stroke={color}
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={LENGTH}
        strokeDashoffset={LENGTH * (1 - fraction)}
        className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
      />
      <text
        x="120"
        y="108"
        textAnchor="middle"
        className="fill-ink"
        style={{ fontFamily: "var(--font-display)", fontSize: 46, fontWeight: 600 }}
      >
        {score === null ? "–" : score.toFixed(1)}
      </text>
      <text x="120" y="130" textAnchor="middle" className="fill-muted" style={{ fontSize: 12 }}>
        out of {SCORE_MAX}
      </text>
      <text x="24" y="148" textAnchor="middle" className="fill-muted" style={{ fontSize: 11 }}>
        {SCORE_MIN}
      </text>
      <text x="216" y="148" textAnchor="middle" className="fill-muted" style={{ fontSize: 11 }}>
        {SCORE_MAX}
      </text>
    </svg>
  );
}
