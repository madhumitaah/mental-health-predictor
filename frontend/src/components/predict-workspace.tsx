"use client";

import { useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiError, requestPrediction } from "@/lib/api";
import { COUNTRIES } from "@/lib/countries";
import { ACADEMIC_LEVELS, GENDERS, PLATFORMS, PURPOSES, STRESS_LEVELS } from "@/lib/options";
import { SAMPLE_VALUES, studentSchema, type FieldName, type StudentFormValues } from "@/lib/schema";
import { CountryField, NumberField, SegmentedField, SelectField } from "./form-fields";
import { ResultPanel } from "./result-panel";
import { ServiceStatus } from "./service-status";

type Status = "idle" | "loading" | "success" | "error";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-5 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[190px_1fr] sm:gap-8">
      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export function PredictWorkspace() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    mode: "onTouched",
  });

  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<{ score: number; values: StudentFormValues } | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const onSubmit = handleSubmit(async (values) => {
    setStatus("loading");
    setServerError(null);
    try {
      const score = await requestPrediction(values);
      setResult({ score, values });
      setStatus("success");

      // On narrow screens the result sits below the form, so bring it into view.
      if (window.matchMedia("(max-width: 1023px)").matches) {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        resultRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      }
    } catch (err) {
      setStatus("error");
      if (err instanceof ApiError) {
        setServerError(err.message);
        for (const [field, messages] of Object.entries(err.fieldErrors)) {
          const first = messages?.[0];
          if (first) setError(field as FieldName, { type: "server", message: first });
        }
      } else {
        setServerError("Something went wrong. Try again.");
      }
    }
  });

  function handleReset() {
    reset({} as StudentFormValues);
    setResult(null);
    setServerError(null);
    setStatus("idle");
    window.scrollTo({ top: 0 });
  }

  const loading = status === "loading";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
      <form
        onSubmit={onSubmit}
        noValidate
        className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
        aria-label="Student habits form"
      >
        <Section title="About you" description="Basic background for the student.">
          <NumberField name="age" label="Age" register={register} error={errors.age} step={1} min={10} max={100} unit="years" />
          <SegmentedField name="gender" legend="Gender" options={GENDERS} register={register} error={errors.gender} />
          <CountryField label="Country" register={register} error={errors.country} listId="country-options" placeholder="Start typing…" />
          <datalist id="country-options">
            {COUNTRIES.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <div className="sm:col-span-2">
            <SegmentedField name="academicLevel" legend="Academic level" options={ACADEMIC_LEVELS} register={register} error={errors.academicLevel} />
          </div>
        </Section>

        <Section title="Social media" description="How the student uses social platforms.">
          <SelectField name="mostUsedPlatform" label="Most used platform" options={PLATFORMS} register={register} error={errors.mostUsedPlatform} placeholder="Choose a platform" />
          <NumberField name="avgDailyUsageHours" label="Daily usage" register={register} error={errors.avgDailyUsageHours} step={0.5} min={0} max={24} unit="hrs/day" />
          <div className="sm:col-span-2">
            <SegmentedField name="purposeOfUse" legend="Main purpose" options={PURPOSES} register={register} error={errors.purposeOfUse} />
          </div>
          <NumberField name="dailyUnlocks" label="Phone unlocks per day" register={register} error={errors.dailyUnlocks} step={1} min={0} hint="Check your phone's screen time settings." />
        </Section>

        <Section title="Daily routine" description="Typical day, averaged over a normal week.">
          <NumberField name="sleepHoursPerNight" label="Sleep" register={register} error={errors.sleepHoursPerNight} step={0.5} min={0} max={24} unit="hrs/night" />
          <NumberField name="studyHours" label="Study time" register={register} error={errors.studyHours} step={0.5} min={0} max={24} unit="hrs/day" />
          <NumberField name="physicalActivityHours" label="Physical activity" register={register} error={errors.physicalActivityHours} step={0.25} min={0} max={3} unit="hrs/day" hint="Up to 3 hours." />
          <div className="sm:col-span-2">
            <SegmentedField name="stressLevel" legend="Stress level" options={STRESS_LEVELS} register={register} error={errors.stressLevel} />
          </div>
        </Section>

        {serverError ? (
          <p role="alert" className="mb-5 rounded-lg border border-low/30 bg-low/5 px-4 py-3 text-sm text-low">
            {serverError}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
          <button type="submit" disabled={loading} className="btn btn-primary min-w-40">
            {loading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Calculating…
              </>
            ) : (
              "Get my score"
            )}
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => reset(SAMPLE_VALUES)} disabled={loading}>
            Use sample answers
          </button>
          <div className="ml-auto">
            <ServiceStatus />
          </div>
        </div>
      </form>

      <div ref={resultRef} className="scroll-mt-6 lg:sticky lg:top-6">
        <ResultPanel result={result} loading={loading} onReset={handleReset} />
      </div>
    </div>
  );
}
