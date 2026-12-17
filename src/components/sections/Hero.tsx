import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { HeroIntro } from "./HeroIntro";
import { cta } from "@/components/layout/nav";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-5 pb-16 pt-10 sm:px-8 md:pt-14 lg:min-h-[calc(100dvh-7.5rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:gap-16 lg:pb-20 lg:pt-12">
        <HeroIntro>
          <p className="mb-5 text-[1rem] font-bold text-sage-deep">קלינאית תקשורת, הערכות בליעה למבוגרים</p>
          <h1 id="hero-title" className="max-w-[22ch] text-[2.4rem] leading-[1.12] sm:text-[3rem] lg:text-[3.3rem]">
            לפעמים שיעול קטן בארוחה מספר סיפור גדול יותר
          </h1>
          <p className="mt-6 max-w-[38ch] text-[1.2rem] leading-relaxed text-ink-soft sm:text-[1.3rem]">
            הערכת בליעה מקצועית בבית, כדי שאבא, אמא או אתם תאכלו ותשתו שוב בביטחון.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={cta.schedule.href}>{cta.schedule.label}</ButtonLink>
            <ButtonLink href={cta.check.href} variant="secondary">
              {cta.check.label}
              <ArrowLeft size={20} aria-hidden="true" />
            </ButtonLink>
          </div>
        </HeroIntro>

        <div>
          <PhotoSlot
            priority
            ratio="4/5"
            alt="ארוחה משפחתית בבית: אדם מבוגר שותה מכוס ליד השולחן"
            brief="צילום טבעי באור יום: אדם מבוגר שותה תה ליד שולחן המטבח, בן או בת משפחה לצידו. ללא בימוי רפואי."
            className="mx-auto max-w-[460px] lg:ms-0"
          />
        </div>
      </div>
    </section>
  );
}
