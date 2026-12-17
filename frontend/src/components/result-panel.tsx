import { ScoreDial } from "./score-dial";
import { buildInsights, describeScore, TONE_COLORS } from "@/lib/score";
import type { StudentFormValues } from "@/lib/schema";

interface ResultPanelProps {
  result: { score: number; values: StudentFormValues } | null;
  loading: boolean;
  onReset: () => void;
}

export function ResultPanel({ result, loading, onReset }: ResultPanelProps) {
  const band = result ? describeScore(result.score) : null;
  const insights = result ? buildInsights(result.values) : [];

  return (
    <section
      aria-labelledby="result-heading"
      aria-live="polite"
      aria-busy={loading}
      className="rounded-2xl border border-line bg-surface p-6 sm:p-7"
    >
      <h2 id="result-heading" className="font-display text-2xl font-semibold tracking-tight">
        Your estimate
      </h2>

      <div className="mt-5">
        <ScoreDial score={result?.score ?? null} tone={band?.tone} />
      </div>

      {loading ? (
        <p className="mt-4 text-center text-sm text-muted">Calculating your score…</p>
      ) : result && band ? (
        <div>
          <p className="mt-4 text-center text-lg font-medium" style={{ color: TONE_COLORS[band.tone] }}>
            {band.label}
          </p>
          <p className="mx-auto mt-1 max-w-sm text-center text-[15px] text-muted">{band.summary}</p>

          <div className="mt-7 border-t border-line pt-5">
            <h3 className="text-sm font-semibold">Worth a look</h3>
            <ul className="mt-3 space-y-3">
              {insights.map((i) => (
                <li key={i.id} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-spruce" aria-hidden="true" />
                  <span>{i.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">
              These tips are general guidance based on your answers, not an explanation of the model.
            </p>
          </div>

          <button type="button" onClick={onReset} className="btn btn-quiet mt-6 w-full">
            Start over
          </button>
        </div>
      ) : (
        <p className="mt-4 text-center text-[15px] text-muted">
          Answer the questions and choose <strong className="font-medium text-ink">Get my score</strong>.
          Your result appears here.
        </p>
      )}
    </section>
  );
}
