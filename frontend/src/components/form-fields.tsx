import type { ReactNode } from "react";
import type { FieldError, UseFormRegister } from "react-hook-form";
import type { StudentFormValues } from "@/lib/schema";

type Register = UseFormRegister<StudentFormValues>;

export type NumericName =
  | "age"
  | "avgDailyUsageHours"
  | "dailyUnlocks"
  | "studyHours"
  | "physicalActivityHours"
  | "sleepHoursPerNight";

export type ChoiceName = "gender" | "academicLevel" | "purposeOfUse" | "stressLevel";

interface FieldShellProps {
  id: string;
  label: string;
  hint?: string;
  error?: FieldError;
  children: ReactNode;
}

function FieldShell({ id, label, hint, error, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error?.message ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-low">
          {error.message}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, error?: FieldError, hint?: string) {
  if (error?.message) return `${id}-error`;
  return hint ? `${id}-hint` : undefined;
}

interface NumberFieldProps {
  name: NumericName;
  label: string;
  register: Register;
  error?: FieldError;
  unit?: string;
  hint?: string;
  step?: number | "any";
  min?: number;
  max?: number;
  placeholder?: string;
}

export function NumberField({
  name,
  label,
  register,
  error,
  unit,
  hint,
  step = "any",
  min,
  max,
  placeholder,
}: NumberFieldProps) {
  return (
    <FieldShell id={name} label={label} hint={hint} error={error}>
      <div className="relative">
        <input
          id={name}
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          max={max}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(name, error, hint)}
          className={`input ${unit ? "pr-14" : ""}`}
          {...register(name, { valueAsNumber: true })}
        />
        {unit ? (
          <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-sm text-muted">
            {unit}
          </span>
        ) : null}
      </div>
    </FieldShell>
  );
}

interface TextFieldProps {
  label: string;
  register: Register;
  error?: FieldError;
  listId?: string;
  placeholder?: string;
}

export function CountryField({ label, register, error, listId, placeholder }: TextFieldProps) {
  return (
    <FieldShell id="country" label={label} error={error}>
      <input
        id="country"
        type="text"
        list={listId}
        autoComplete="country-name"
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy("country", error)}
        className="input"
        {...register("country")}
      />
    </FieldShell>
  );
}

interface SelectFieldProps {
  name: "mostUsedPlatform";
  label: string;
  options: readonly string[];
  register: Register;
  error?: FieldError;
  placeholder: string;
}

export function SelectField({ name, label, options, register, error, placeholder }: SelectFieldProps) {
  return (
    <FieldShell id={name} label={label} error={error}>
      <select
        id={name}
        defaultValue=""
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error)}
        className="input appearance-none bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23566370' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")",
        }}
        {...register(name)}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

interface SegmentedFieldProps {
  name: ChoiceName;
  legend: string;
  options: readonly string[];
  register: Register;
  error?: FieldError;
}

export function SegmentedField({ name, legend, options, register, error }: SegmentedFieldProps) {
  return (
    <fieldset
      aria-describedby={error ? `${name}-error` : undefined}
      aria-invalid={error ? true : undefined}
    >
      <legend className="mb-1.5 text-sm font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input type="radio" value={option} className="peer sr-only" {...register(name)} />
            <span className="block rounded-lg border border-line bg-surface px-3.5 py-2 text-sm transition-colors hover:border-spruce/40 peer-checked:border-spruce peer-checked:bg-spruce peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-spruce">
              {option}
            </span>
          </label>
        ))}
      </div>
      {error?.message ? (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm text-low">
          {error.message}
        </p>
      ) : null}
    </fieldset>
  );
}
