import { homeAdvantages } from "@/content/clinical";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoSlot } from "@/components/ui/PhotoSlot";

/**
 * 3-column bento, 9 cells exactly: first item spans 2 columns
 * (2 + 7 = 9). Background variation: photo, accent tint, sage tint.
 */
export function HomeBento() {
  const [first, ...rest] = homeAdvantages;
  const tones = ["bg-surface", "bg-sage-tint", "bg-surface", "bg-accent-tint", "bg-surface", "bg-surface", "bg-cream"];
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Reveal as="li" className="grid overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface sm:col-span-2 md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-end p-7 sm:p-9">
          <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full bg-accent text-accent-ink">
            <Icon name={first.icon} size={24} />
          </span>
          <h3 className="text-[1.7rem] sm:text-[2rem]">{first.title}</h3>
          <p className="mt-2 text-ink-soft">{first.body}</p>
        </div>
        <PhotoSlot
          ratio="4/3"
          alt="שולחן ארוחה ביתי עם צלחת וכוס"
          brief="שולחן מטבח ביתי עם ארוחה פשוטה וכוס מים, אור טבעי, בלי אנשים."
          className="!rounded-none border-0 md:h-full"
          sizes="(min-width: 1024px) 30vw, 100vw"
        />
      </Reveal>
      {rest.map((a, i) => (
        <Reveal
          as="li"
          key={a.title}
          delay={0.05 * (i % 3)}
          className={`rounded-[var(--radius-panel)] border border-line p-7 ${tones[i]}`}
        >
          <span className="mb-4 inline-flex size-11 items-center justify-center rounded-full border border-line bg-bg text-accent">
            <Icon name={a.icon} size={22} />
          </span>
          <h3 className="text-[1.35rem]">{a.title}</h3>
          <p className="mt-1.5 text-ink-soft">{a.body}</p>
        </Reveal>
      ))}
    </ul>
  );
}
