import { CaretDown } from "@phosphor-icons/react/ssr";
import { faq, type FaqItem } from "@/content/faq";
import { site } from "@/content/site";
import { Missing } from "@/components/ui/Missing";
import { SourceRefs } from "@/components/ui/SourceRefs";

function Fill({ item }: { item: FaqItem }) {
  if (!item.fill) return null;
  const v = site.service[item.fill.key] as unknown;
  if (Array.isArray(v)) {
    return v.length ? <p>{v.join(", ")}</p> : <Missing label={item.fill.label} block />;
  }
  return v ? <p>{String(v)}</p> : <Missing label={item.fill.label} block />;
}

/** Native <details>: keyboard & screen-reader friendly with zero JS. */
export function FaqList({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const items = featuredOnly ? faq.filter((f) => f.featured) : faq;
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.id} id={`faq-${f.id}`} className="group">
          <summary className="flex min-h-[4rem] cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.3rem] font-semibold leading-snug sm:text-[1.45rem] [&::-webkit-details-marker]:hidden">
            {f.q}
            <CaretDown
              size={24}
              aria-hidden="true"
              className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <div className="max-w-[68ch] space-y-3 pb-7 text-ink-soft">
            {f.a.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Fill item={f} />
            {f.sources && <SourceRefs ids={f.sources} />}
          </div>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq
      .filter((f) => !f.fill || (() => { const v = site.service[f.fill!.key] as unknown; return Array.isArray(v) ? v.length > 0 : !!v; })())
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
      })),
  };
}
