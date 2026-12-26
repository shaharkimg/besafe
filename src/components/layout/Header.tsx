"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";
import { A11yMenu } from "./A11yMenu";
import { mainNav, cta } from "./nav";
import { buttonClass } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync UI with route change
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label="ניווט ראשי" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`inline-flex min-h-[2.75rem] items-center rounded-full px-3.5 text-[1rem] font-semibold transition-colors hover:bg-cream hover:text-accent ${
                    isActive(item.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <A11yMenu />
          </div>
          <div className="hidden md:block">
            <Link href={cta.schedule.href} className={buttonClass("primary", "!min-h-[2.75rem] !px-5 !text-[0.98rem]")}>
              {cta.schedule.label}
            </Link>
          </div>
          <button
            type="button"
            className="inline-flex size-12 items-center justify-center rounded-full border border-line xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "סגירת התפריט" : "פתיחת התפריט"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <List size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-bg xl:hidden"
          >
            <nav aria-label="ניווט ראשי במובייל" className="mx-auto max-w-[1240px] px-5 pb-8 pt-3 sm:px-8">
              <ul className="divide-y divide-line">
                {[{ href: "/", label: "עמוד הבית" }, ...mainNav, { href: "/contact", label: "יצירת קשר" }].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) && item.href !== "/" ? "page" : undefined}
                      className="flex min-h-[3.5rem] items-center font-display text-[1.35rem] font-semibold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href={cta.schedule.href} className={buttonClass("primary")}>
                  {cta.schedule.label}
                </Link>
                <div className="sm:hidden">
                  <A11yMenu />
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
