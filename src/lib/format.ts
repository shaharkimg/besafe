const fmt = new Intl.DateTimeFormat("he-IL", { day: "numeric", month: "long", year: "numeric" });

/** "17 בדצמבר 2026" from an ISO date (YYYY-MM-DD). */
export function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : fmt.format(d);
}
