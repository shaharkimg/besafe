/**
 * Conversion events only. Allowed event names are fixed here so that no
 * free-form (and potentially medical) data can be sent by mistake.
 */
type EventName =
  | "contact_form_submitted"
  | "call_clicked"
  | "whatsapp_clicked"
  | "questionnaire_completed"
  | "myth_quiz_completed";

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  }
}

export function track(event: EventName) {
  try {
    window.plausible?.(event);
  } catch {}
}
