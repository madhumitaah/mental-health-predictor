import { z } from "zod";
import {
  ACADEMIC_LEVELS,
  GENDERS,
  PLATFORMS,
  PURPOSES,
  STRESS_LEVELS,
} from "./options";

function choice<T extends readonly [string, ...string[]]>(values: T, message: string) {
  return z.enum(values, { errorMap: () => ({ message }) });
}

function bounded(min: number, max: number) {
  const message = `Enter a number between ${min} and ${max}`;
  return z
    .number({ required_error: message, invalid_type_error: message })
    .min(min, message)
    .max(max, message);
}

/**
 * Single source of truth for the form. Used in the browser (react-hook-form)
 * and again on the server in /api/predict, so bad data never reaches FastAPI.
 */
export const studentSchema = z
  .object({
    age: bounded(10, 100).int("Use a whole number"),
    gender: choice(GENDERS, "Choose a gender"),
    country: z
      .string({ required_error: "Enter your country" })
      .trim()
      .min(2, "Enter your country")
      .max(60, "Country name is too long")
      .regex(/^[\p{L}\s.'\-()&,]+$/u, "Use letters only"),
    academicLevel: choice(ACADEMIC_LEVELS, "Choose an academic level"),
    mostUsedPlatform: choice(PLATFORMS, "Choose a platform"),
    purposeOfUse: choice(PURPOSES, "Choose a main purpose"),
    avgDailyUsageHours: bounded(0, 24),
    dailyUnlocks: bounded(0, 1000).int("Use a whole number"),
    studyHours: bounded(0, 24),
    physicalActivityHours: bounded(0, 3),
    sleepHoursPerNight: bounded(0, 24),
    stressLevel: choice(STRESS_LEVELS, "Choose a stress level"),
  })
  .superRefine((v, ctx) => {
    if (v.sleepHoursPerNight + v.studyHours > 24) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["studyHours"],
        message: "Study and sleep together can't add up to more than 24 hours",
      });
    }
    if (v.sleepHoursPerNight + v.avgDailyUsageHours > 24) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["avgDailyUsageHours"],
        message: "Social media and sleep together can't add up to more than 24 hours",
      });
    }
  });

export type StudentFormValues = z.infer<typeof studentSchema>;
export type FieldName = keyof StudentFormValues;

/** Maps the camelCase form values to the snake_case body FastAPI expects. */
export function toBackendPayload(v: StudentFormValues) {
  return {
    age: v.age,
    gender: v.gender,
    country: v.country,
    academic_level: v.academicLevel,
    most_used_platform: v.mostUsedPlatform,
    purpose_of_use: v.purposeOfUse,
    avg_daily_usage_hours: v.avgDailyUsageHours,
    daily_unlocks: v.dailyUnlocks,
    study_hours: v.studyHours,
    physical_activity_hours: v.physicalActivityHours,
    sleep_hours_per_night: v.sleepHoursPerNight,
    stress_level: v.stressLevel,
  };
}

// What FastAPI returns.
export const backendResponseSchema = z.object({
  mental_health_score: z.number().finite(),
});

// What our /api/predict route returns to the browser.
export const predictResponseSchema = z.object({
  score: z.number().finite(),
});

export const apiErrorSchema = z.object({
  error: z.string(),
  fieldErrors: z.record(z.array(z.string())).optional(),
});

export const SAMPLE_VALUES: StudentFormValues = {
  age: 20,
  gender: "Female",
  country: "India",
  academicLevel: "Undergraduate",
  mostUsedPlatform: "Instagram",
  purposeOfUse: "Entertainment",
  avgDailyUsageHours: 5.5,
  dailyUnlocks: 80,
  studyHours: 4,
  physicalActivityHours: 0.5,
  sleepHoursPerNight: 6.5,
  stressLevel: "High",
};
