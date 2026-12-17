/**
 * Visible placeholder for information that must be supplied by the clinician.
 * Never replace with invented content. Search the codebase for <Missing to
 * find every slot, or read MISSING_DETAILS.md.
 */
export function Missing({ label, block = false }: { label: string; block?: boolean }) {
  const Tag = block ? "div" : "span";
  return (
    <Tag
      className={`${block ? "flex" : "inline-flex"} items-center gap-1.5 rounded-md border border-dashed border-sage-deep/50 bg-sage-tint px-2 py-0.5 text-[0.9em] font-semibold text-sage-deep`}
      data-missing={label}
    >
      להשלמה: {label}
    </Tag>
  );
}
