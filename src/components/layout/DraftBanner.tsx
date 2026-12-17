import { site } from "@/content/site";

/** Shown until the clinician approves the clinical content (site.clinicalContentApproved). */
export function DraftBanner() {
  if (site.clinicalContentApproved) return null;
  return (
    <div className="bg-sage-deep px-5 py-2 text-center text-[0.9rem] font-semibold text-bg">
      גרסת טיוטה: התוכן הקליני באתר ממתין לאישור מקצועי של קלינאית התקשורת לפני פרסום.
    </div>
  );
}
