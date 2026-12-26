import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

/** Shared layout for long-form legal / policy text. */
export function LegalBody({ children }: { children: ReactNode }) {
  return (
    <section aria-label="תוכן" className="py-14 sm:py-20">
      <Container>
        <div className="prose-he">{children}</div>
      </Container>
    </section>
  );
}
