// Allowed values mirror the Literal[...] types in the FastAPI model exactly.
export const GENDERS = ["Male", "Female"] as const;
export const ACADEMIC_LEVELS = ["High School", "Undergraduate", "Graduate"] as const;
export const PLATFORMS = [
  "Facebook",
  "LinkedIn",
  "Instagram",
  "Snapchat",
  "Twitter",
  "YouTube",
  "TikTok",
  "LINE",
  "KakaoTalk",
  "VKontakte",
  "WhatsApp",
  "WeChat",
] as const;
export const PURPOSES = ["Education", "Networking", "Entertainment", "News"] as const;
export const STRESS_LEVELS = ["Low", "Medium", "High", "Very High"] as const;

export type Gender = (typeof GENDERS)[number];
export type AcademicLevel = (typeof ACADEMIC_LEVELS)[number];
export type Platform = (typeof PLATFORMS)[number];
export type Purpose = (typeof PURPOSES)[number];
export type StressLevel = (typeof STRESS_LEVELS)[number];
