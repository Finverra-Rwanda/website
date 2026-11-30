"use client";

import { AnimatePresence, motion, MotionConfig, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT, NAV, PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

const PANELS: Record<string, { title: string; note: string; href: string; photo: string }[]> = {
  "/services": [
    { title: "INKINGI", note: "Facility", href: "/services#inkingi", photo: PHOTOS.skyline },
    { title: "HAMWE", note: "Cooperation", href: "/services#hamwe", photo: PHOTOS.aerial },
  ],
  "/join": [
    { title: "Entrepreneur", note: "Build & grow", href: "/join#entrepreneur", photo: PHOTOS.sunrise },
    { title: "Investor", note: "Invest with trust", href: "/join#investor", photo: PHOTOS.skyline },
  ],
};

/** Link text that rolls over to a yellow copy on hover. */
function Roll({ children }: { children: string }) {
  return (
    <span className="relative block overflow-hidden leading-6">
      <span className="block transition-transform duration-300 group-hover:-translate-y-full">{children}</span>
      <span aria-hidden="true" className="absolute inset-x-0 top-full block text-sun transition-transform duration-300 group-hover:-translate-y-full">{children}</span>
    </span>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [away, setAway] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  // step aside while reading down, come back on the first scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    setSolid(y > 30);
    if (Math.abs(delta) > 3) {
      setAway(y > 240 && delta > 0);
      setPanel(null);
    }
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const shut = () => { setOpen(false); setPanel(null); };
  const marker = hover ?? NAV.find((n) => n.href === path)?.href ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <header
        onKeyDown={(e) => e.key === "Escape" && shut()}
        onMouseLeave={() => { setPanel(null); setHover(null); }}
        className={cn("on-dark fixed inset-x-0 top-0 z-50 text-white transition-transform duration-500 focus-within:translate-y-0", away && !open && "-translate-y-[calc(100%+1.5rem)]")}
      >
        <div aria-hidden="true" className={cn("facet-edge absolute inset-x-0 top-0 -z-10 h-[calc(100%+18px)] bg-teal-950/92 backdrop-blur-md transition-opacity duration-300", solid || panel ? "opacity-100" : "opacity-0")} />
        <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 top-0 h-[3px] origin-left bg-sun" />

        <nav aria-label="Main" className="relative z-20 mx-auto flex h-24 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-10">
          <Link href="/" onClick={shut} className="shrink-0">
            <Image src="/logo-finverra.png" alt="Finverra, Finance with Trust: home" width={163} height={68} loading="eager" />
          </Link>

          <ul className="hidden items-center gap-8 xl:flex">
            {NAV.filter((n) => n.href !== "/").map((n) => (
              <li key={n.href} className="relative">
                <Link
                  href={n.href}
                  onClick={shut}
                  onMouseEnter={() => { setHover(n.href); setPanel(PANELS[n.href] ? n.href : null); }}
                  aria-current={path === n.href ? "page" : undefined}
                  className="group block py-3 text-[15px] font-medium"
                >
                  <Roll>{n.label}</Roll>
                </Link>
                {marker === n.href && (
                  <motion.span layoutId="nav-facet" aria-hidden="true" className="absolute -bottom-1 left-1/2 -ml-2 h-2.5 w-4 bg-sun [clip-path:polygon(50%_0,100%_100%,0_100%)]" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <Link href="/join" onClick={shut} onMouseEnter={() => { setHover(null); setPanel("/join"); }} className="group hidden items-center sm:flex">
              <span className="facet flex min-h-12 items-center gap-3 bg-sun pl-6 pr-5 font-display text-base font-bold text-teal-900">
                Join Now <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Link>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="relative size-11 xl:hidden">
              <span className={cn("absolute left-1.5 h-0.5 w-8 bg-white transition-all duration-300", open ? "top-[21px] rotate-45" : "top-4")} />
              <span className={cn("absolute right-1.5 h-0.5 bg-sun transition-all duration-300", open ? "left-1.5 top-[21px] w-8 -rotate-45" : "top-[27px] w-5")} />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {panel && !open && (
            <motion.div key="panel" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="absolute inset-x-0 top-full hidden bg-teal-950 xl:block">
              <ul className="mx-auto grid max-w-[90rem] grid-cols-2 gap-1 px-10 pb-8 pt-3">
                {PANELS[panel].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={shut} className="group relative block h-52 overflow-hidden">
                      <span aria-hidden="true" className="absolute inset-0 bg-cover bg-center opacity-45 transition duration-700 group-hover:scale-105 group-hover:opacity-85" style={{ backgroundImage: `url("${item.photo}")` }} />
                      <span className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4 [text-shadow:0_2px_20px_rgba(1,31,40,.9)]">
                        <span>
                          <span className="block text-sm font-semibold text-sun">{item.note}</span>
                          <span className="block font-display text-6xl font-extrabold tracking-tight">{item.title}</span>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="size-12 shrink-0 text-sun transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 0)" }}
              animate={{ clipPath: "polygon(-150% 0, 100% 0, 100% 250%)" }}
              exit={{ clipPath: "polygon(100% 0, 100% 0, 100% 0)" }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-10 flex h-dvh flex-col overflow-y-auto bg-teal-950 px-6 pb-8 pt-28 xl:hidden"
            >
              <ul>
                {[...NAV, { href: "/join", label: "Join Now" }].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06 }} className="border-b border-white/10">
                    <Link href={n.href} onClick={shut} aria-current={path === n.href ? "page" : undefined} className="flex items-center justify-between gap-3 py-3.5 font-display text-[clamp(1.5rem,7vw,2.5rem)] font-bold leading-tight aria-[current=page]:text-sun">
                      {n.label} <ArrowUpRight aria-hidden="true" className="size-6 shrink-0 text-sun" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="mt-auto pt-8 font-display text-2xl font-bold text-sun">{CONTACT.phone}</a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
