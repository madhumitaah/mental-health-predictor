import type { StudentFormValues } from "./schema";

// Assumed scale of the model's output. Higher = better self-reported wellbeing.
// Change these two numbers if your training data uses a different range.
export const SCORE_MIN = 1;
export const SCORE_MAX = 10;

export type Tone = "good" | "fair" | "low";

export interface ScoreBand {
  tone: Tone;
  label: string;
  summary: string;
}

export const TONE_COLORS: Record<Tone, string> = {
  good: "#2f7d4f",
  fair: "#b7791f",
  low: "#b4453a",
};

export function clampFraction(score: number): number {
  const f = (score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN);
  return Math.min(1, Math.max(0, f));
}

export function describeScore(score: number): ScoreBand {
  if (score >= 7) {
    return {
      tone: "good",
      label: "Higher range",
      summary: "Students with habits like these tend to report better mental health.",
    };
  }
  if (score >= 5) {
    return {
      tone: "fair",
      label: "Middle range",
      summary: "Habits like these sit in the middle. A few small changes could shift the score.",
    };
  }
  return {
    tone: "low",
    label: "Lower range",
    summary: "Students with habits like these tend to report lower mental health scores.",
  };
}

export interface Insight {
  id: string;
  text: string;
}

/**
 * Plain rule-of-thumb observations about the inputs. These are general
 * guidance, not an explanation of how the model reached its number.
 */
export function buildInsights(v: StudentFormValues): Insight[] {
  const out: Insight[] = [];

  if (v.sleepHoursPerNight < 7) {
    out.push({
      id: "sleep",
      text: `Sleep is ${v.sleepHoursPerNight} hours a night. Most health guidelines suggest 7 or more for students.`,
    });
  }
  if (v.avgDailyUsageHours >= 5) {
    out.push({
      id: "usage",
      text: `Social media takes ${v.avgDailyUsageHours} hours a day. App timers or scheduled breaks can help bring that down.`,
    });
  }
  if (v.dailyUnlocks >= 100) {
    out.push({
      id: "unlocks",
      text: `${v.dailyUnlocks} phone unlocks a day is a lot. Turning off non-essential notifications usually cuts this.`,
    });
  }
  if (v.physicalActivityHours < 0.5) {
    out.push({
      id: "activity",
      text: "Physical activity is very low. Even a 20 to 30 minute walk most days is a good start.",
    });
  }
  if (v.stressLevel === "High" || v.stressLevel === "Very High") {
    out.push({
      id: "stress",
      text: "Stress is high. Talking with a counselor, teacher, or someone you trust can make a real difference.",
    });
  }
  if (out.length === 0) {
    out.push({
      id: "balanced",
      text: "Sleep, screen time, activity, and stress all look balanced for these inputs.",
    });
  }
  return out.slice(0, 4);
}
