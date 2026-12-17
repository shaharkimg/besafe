import { evidenceLabels, type EvidenceKind } from "@/content/clinical";

const tone: Record<EvidenceKind, string> = {
  fact: "bg-accent-tint text-accent",
  sign: "bg-sage-tint text-sage-deep",
  risk: "bg-cream text-ink-soft border border-line",
  individual: "bg-cream text-ink-soft border border-line",
};

export function EvidenceBadge({ kind }: { kind: EvidenceKind }) {
  return (
    <span className={`inline-block rounded-full px-3 py-0.5 text-[0.8rem] font-semibold ${tone[kind]}`}>
      {evidenceLabels[kind]}
    </span>
  );
}
