import type { Metadata } from "next";
import { Accent, BlobPhoto, PageHero, Pending, RollLink, SectionHead, wrap } from "@/components/ui-bits";
import { WavePath } from "@/components/wave-path";
import { JOURNEY, MEETING_TYPES, PHOTOS, SERVICE_QUESTIONS, SERVICES } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Service Components" };

export default function Services() {
  return (
    <>
      <PageHero label="Service components" title={<>From idea to <Accent>investment-ready.</Accent></>} image={PHOTOS.meeting} actions={SERVICES.map((s, i) => <RollLink key={s.slug} href={`/services#${s.slug}`} look={i ? "light" : "dark"}>{s.name}</RollLink>)}>
        A full suite of tools and expertise to take your business from idea to investment-ready, through two service components.
      </PageHero>

      {SERVICES.map((s, i) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className={cn("overflow-hidden py-20", i && "wash")}>
          <div className={cn(wrap, "grid items-center gap-14 lg:grid-cols-2 lg:gap-20")}>
            <div className={cn("reveal", i && "lg:order-2")}><BlobPhoto src={s.image} /></div>
            <div>
              <em className="font-serif text-[1.625rem] italic text-leaf">“{s.meaning}”</em>
              <h2 id={`${s.slug}-title`} className="mt-1 text-[1.875rem] font-semibold tracking-[-0.025em] text-brand sm:text-[2.375rem]">{s.name}</h2>
              <p className="mt-2 text-[0.90625rem] text-muted-foreground"><em lang="rw">{s.word}</em> is Kinyarwanda for “{s.meaning}”. Your guide to this service covers:</p>
              <ol className="relative mt-7">
                <li aria-hidden="true" className="absolute bottom-4 left-[0.8125rem] top-4 w-0.5 bg-[linear-gradient(180deg,#023341,#22c08a)]" />
                {SERVICE_QUESTIONS.map((q, n) => (
                  <li key={q} className="reveal relative flex items-center gap-4 py-2.5 text-[0.9375rem] font-medium text-brand">
                    <span aria-hidden="true" className="z-10 grid size-7 shrink-0 place-items-center rounded-full bg-white text-[0.75rem] font-bold text-leaf ring-2 ring-leaf/40">{n + 1}</span>{q}
                  </li>
                ))}
              </ol>
              <p className="mt-6"><Pending>FINVERRA is finalising the official details. Our team can walk you through them today.</Pending></p>
              <div className="mt-6"><RollLink href="/#book">Book a consultation</RollLink></div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[linear-gradient(180deg,#fff,#eaf8f2_55%,#fff)] py-20">
        <div className={wrap}>
          <SectionHead center label="The platform process" title={<>How a project moves <Accent>through FINVERRA</Accent></>}>This is the general journey on the platform.</SectionHead>
          <WavePath items={JOURNEY} />
        </div>
      </section>

      <section className={cn(wrap, "py-20")}>
        <SectionHead label="Talk with our team" title={<>Four ways to <Accent>start a conversation</Accent></>} action={<RollLink href="/#book">Book a meeting</RollLink>} />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {MEETING_TYPES.map((t, i) => (
            <li key={t.name} className="reveal">
              <em className="text-gradient font-serif text-[2.75rem] italic leading-none">0{i + 1}</em>
              <h3 className="mt-3 text-[1rem] font-semibold text-brand">{t.name}</h3>
              <p className="mt-1.5 text-[0.84375rem] leading-relaxed text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
