import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "What the model uses, how to read the score, and its limits.",
};

const INPUTS = [
  ["Age", "Whole number from 10 to 100"],
  ["Gender", "Male or Female"],
  ["Country", "Any country name"],
  ["Academic level", "High School, Undergraduate, or Graduate"],
  ["Most used platform", "One of 12 platforms, from Facebook to WeChat"],
  ["Main purpose", "Education, Networking, Entertainment, or News"],
  ["Daily social media use", "0 to 24 hours"],
  ["Phone unlocks per day", "Whole number, 0 or more"],
  ["Study time", "0 to 24 hours per day"],
  ["Physical activity", "0 to 3 hours per day"],
  ["Sleep", "0 to 24 hours per night"],
  ["Stress level", "Low, Medium, High, or Very High"],
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">About Wellscreen</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Wellscreen sends your answers to a machine learning model trained on student survey data. The
        model returns one number: an estimated mental health score.
      </p>

      <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">What the model uses</h2>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-[15px]">
          <caption className="sr-only">Inputs and accepted values</caption>
          <thead>
            <tr className="border-b border-line text-sm text-muted">
              <th scope="col" className="py-2 pr-6 font-medium">Input</th>
              <th scope="col" className="py-2 font-medium">Accepted values</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {INPUTS.map(([name, values]) => (
              <tr key={name}>
                <th scope="row" className="py-3 pr-6 font-medium">{name}</th>
                <td className="py-3 text-muted">{values}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">Reading the score</h2>
      <p className="mt-3 leading-relaxed text-muted">
        The dial assumes a scale of 1 to 10, where a higher score means better self-reported mental
        health. Scores of 7 and above show as the higher range, 5 to 6.9 as the middle range, and below 5
        as the lower range. If your model uses a different scale, update <code className="rounded bg-spruce-wash px-1.5 py-0.5 text-sm">SCORE_MIN</code> and{" "}
        <code className="rounded bg-spruce-wash px-1.5 py-0.5 text-sm">SCORE_MAX</code> in <code className="rounded bg-spruce-wash px-1.5 py-0.5 text-sm">src/lib/score.ts</code>.
      </p>

      <h2 className="mt-12 font-display text-2xl font-semibold tracking-tight">Limits and privacy</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
        <li>The score reflects patterns in a survey dataset. It can&rsquo;t describe one person&rsquo;s situation with certainty.</li>
        <li>It is not a diagnosis and shouldn&rsquo;t replace advice from a health professional.</li>
        <li>Your answers go from your browser to this app&rsquo;s server and on to the prediction service. This app doesn&rsquo;t save them.</li>
      </ul>

      <p className="mt-12">
        <Link href="/predict" className="btn btn-primary">
          Get a score
        </Link>
      </p>
    </div>
  );
}
