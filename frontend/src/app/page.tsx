import Link from "next/link";
import { ScoreDial } from "@/components/score-dial";

const GROUPS = [
  {
    title: "About the student",
    items: "Age, gender, country, and academic level.",
  },
  {
    title: "Social media habits",
    items: "Most used platform, main purpose, hours per day, and phone unlocks per day.",
  },
  {
    title: "Daily routine",
    items: "Sleep, study time, physical activity, and stress level.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            How do a student&rsquo;s daily habits line up with their mental health score?
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Enter a few details about screen time, sleep, study, and stress. A trained model returns an
            estimated score in seconds.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/predict" className="btn btn-primary px-6 py-3 text-base">
              Get a score
            </Link>
            <Link href="/about" className="btn btn-quiet px-6 py-3 text-base">
              How it works
            </Link>
          </div>
        </div>

        <figure className="rounded-2xl border border-line bg-surface p-8">
          <ScoreDial score={7.2} tone="good" />
          <figcaption className="mt-3 text-center text-sm text-muted">
            Example result, for illustration only
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight">What you&rsquo;ll be asked</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {GROUPS.map((g) => (
              <div key={g.title} className="grid gap-1 py-5 sm:grid-cols-[260px_1fr] sm:gap-8">
                <dt className="font-medium">{g.title}</dt>
                <dd className="text-muted">{g.items}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-muted">
            It takes about two minutes.{" "}
            <Link href="/predict" className="font-medium text-spruce underline underline-offset-4 hover:text-spruce-deep">
              Start the form
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
