import type { Metadata } from "next";
import { PredictWorkspace } from "@/components/predict-workspace";

export const metadata: Metadata = {
  title: "Predict",
  description: "Enter a student's habits to get an estimated mental health score.",
};

export default function PredictPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Estimate a mental health score
        </h1>
        <p className="mt-3 text-lg text-muted">
          Answer all questions with typical values. Nothing is stored by this app.
        </p>
      </header>
      <PredictWorkspace />
    </div>
  );
}
