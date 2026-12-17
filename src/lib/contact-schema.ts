import { z } from "zod";

export const reasons = [
  { value: "schedule", label: "לתיאום הערכה בבית" },
  { value: "concern", label: "אני מודאג/ת לגבי בן משפחה" },
  { value: "question", label: "יש לי שאלה לקלינאית תקשורת" },
  { value: "institution", label: "פנייה מטעם מוסד או מסגרת" },
] as const;

export type Reason = (typeof reasons)[number]["value"];

/**
 * Minimal data only. There is intentionally NO medical field:
 * the free-text note asks people not to include medical details.
 */
export const contactSchema = z.object({
  reason: z.enum(["schedule", "concern", "question", "institution"]),
  name: z.string().trim().min(2, "נא לכתוב שם").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?972|0)(?:[\s-]?\d){8,9}$/, "נא לכתוב מספר טלפון ישראלי תקין"),
  preferred: z.enum(["phone", "whatsapp"]),
  area: z.string().trim().max(60).optional().or(z.literal("")),
  organization: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().max(600, "עד 600 תווים").optional().or(z.literal("")),
  consent: z.literal(true, { message: "נדרש אישור כדי שנוכל לחזור אליכם" }),
  // anti-spam
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number(),
});

export type ContactInput = z.infer<typeof contactSchema>;
