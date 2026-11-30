import { ArrowUpRight } from "lucide-react";
import { ACCOUNTS, PHOTOS, PLATFORM_URL } from "@/lib/content";
import { cn } from "@/lib/utils";
import { btnSun, display } from "./ui-bits";

const PHOTO = { entrepreneur: PHOTOS.sunrise, investor: PHOTOS.skyline } as Record<string, string>;

/** Two doors: the one you point at opens wider. */
export function Doors() {
  return (
    <div className="on-dark flex flex-col bg-teal-950 text-white lg:min-h-[max(50rem,100svh)] lg:flex-row">
      {ACCOUNTS.map((a, i) => (
        <section key={a.id} id={a.id} aria-labelledby={`${a.id}-title`} className={cn("group relative isolate flex flex-1 scroll-mt-0 flex-col justify-end overflow-hidden px-6 pb-14 pt-36 transition-[flex-grow] duration-700 ease-out sm:px-12 lg:has-focus-visible:grow-[1.45] lg:hover:grow-[1.45]", i === 1 && "pt-20 lg:pt-36")}>
          <div aria-hidden="true" className="absolute inset-0 -z-20 bg-cover bg-center transition duration-1000 group-hover:scale-105" style={{ backgroundImage: `url("${PHOTO[a.id]}")` }} />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-teal-950 via-teal-950/75 to-teal-950/15" />
          <div className="max-w-md">
            <p className="font-hand text-3xl text-sun">{a.tag}</p>
            <h2 id={`${a.id}-title`} className={cn(display, "mt-1 text-[clamp(2.75rem,5vw,4.5rem)]")}>{a.title}</h2>
            <p className="mt-4 text-lg text-white/80">{a.summary}</p>
            <ol className="mt-7">
              {a.steps.map((s, n) => (
                <li key={s} className="flex gap-4 border-t border-white/20 py-3 text-sm leading-relaxed">
                  <span aria-hidden="true" className="font-display text-lg font-extrabold text-sun">{n + 1}</span>{s}
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href={`${PLATFORM_URL}/dashboard/${a.id}/signup`} className={btnSun}>Create account <span className="sr-only">as {a.title}</span><ArrowUpRight aria-hidden="true" className="size-5" /></a>
              <a href={`${PLATFORM_URL}/dashboard/${a.id}/login`} className="inline-flex min-h-11 items-center font-semibold underline decoration-sun decoration-2 underline-offset-8">Sign in<span className="sr-only"> as {a.title}</span></a>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
