/** Shared form contracts used by both server actions and client forms. */

export type FormStatus = "idle" | "success" | "error" | "unconfigured";

export type FormState = {
  status: FormStatus;
  message: string;
  fieldErrors?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle", message: "" };

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ENQUIRY_TOPICS = [
  "General visit",
  "Accessibility",
  "Group or school visit",
  "Research & collections",
  "Press",
] as const;
