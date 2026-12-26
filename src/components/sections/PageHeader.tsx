import Link from "next/link";
import type { ReactNode } from "react";
import { CaretLeft } from "@phosphor-icons/react/ssr";
import { Container } from "@/components/ui/Container";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { name: string; path: string };

/** Inner-page header: breadcrumbs (visible + structured data), H1, intro. */
export function PageHeader({
  title,
  intro,
  crumbs,
  tone = "cream",
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** Trail after the home crumb; the last item is the current page. */
  crumbs: Crumb[];
  tone?: "cream" | "plain";
  children?: ReactNode;
}) {
  const trail = [{ name: "דף הבית", path: "/" }, ...crumbs];
  return (
    <header className={`${tone === "cream" ? "bg-cream" : ""} border-b border-line`}>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <Container className="pb-14 pt-8 sm:pb-20 sm:pt-10">
        <nav aria-label="פירורי לחם" className="text-[0.95rem] text-ink-soft">
          <ol className="flex flex-wrap items-center gap-1.5">
            {trail.map((c, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-1.5">
                  {last ? (
                    <span aria-current="page" className="font-semibold text-ink">
                      {c.name}
                    </span>
                  ) : (
                    <>
                      <Link href={c.path} className="underline-offset-4 hover:text-accent hover:underline">
                        {c.name}
                      </Link>
                      <CaretLeft size={14} aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 className="mt-8 max-w-[24ch] text-[2.3rem] leading-[1.12] sm:text-[2.9rem] lg:text-[3.3rem]">{title}</h1>
        {intro && <div className="mt-5 max-w-[60ch] text-[1.2rem] leading-relaxed text-ink-soft">{intro}</div>}
        {children}
      </Container>
    </header>
  );
}
