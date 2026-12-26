import { assessmentComparison as c } from "@/content/clinical";
import { SourceRefs } from "@/components/ui/SourceRefs";

/** Real comparison data, so a table is the honest component here. */
export function AssessmentComparison() {
  return (
    <div>
      <div tabIndex={0} role="region" aria-label="טבלת השוואה בין סוגי הערכות, ניתן לגלול לצדדים" className="overflow-x-auto rounded-[var(--radius-panel)] border border-line bg-surface">
        <table className="w-full min-w-[44rem] border-collapse text-start">
          <caption className="sr-only">השוואה בין הערכה קלינית לבין בדיקות FEES ו-VFSS</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-[9rem] p-5" />
              {c.columns.map((col, i) => (
                <th key={col} scope="col" className={`p-5 text-start align-bottom ${i === 0 ? "bg-accent-tint" : ""}`}>
                  <span className="block font-display text-[1.35rem]" dir="auto">
                    {col}
                  </span>
                  <span className="mt-1 block text-[0.92rem] font-semibold text-ink-soft">{c.columnSub[i]}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r, ri) => (
              <tr key={r.label} className={ri < c.rows.length - 1 ? "border-b border-line" : ""}>
                <th scope="row" className="p-5 text-start align-top font-bold">
                  {r.label}
                </th>
                {r.cells.map((cell, i) => (
                  <td key={i} className={`p-5 align-top text-[1rem] text-ink-soft ${i === 0 ? "bg-accent-tint/60 text-ink" : ""}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 max-w-[70ch] text-ink">
        <strong>בשורה התחתונה:</strong> הערכה קלינית היא נקודת פתיחה חשובה ולעיתים מספיקה, אבל היא לא יכולה לשלול
        אספירציה בוודאות. כשיש חשד שלא ניתן לברר מבחוץ, ההמלצה תהיה להמשיך לבדיקה מכשירית.
      </p>
      <SourceRefs ids={c.sources} className="mt-3" />
    </div>
  );
}
