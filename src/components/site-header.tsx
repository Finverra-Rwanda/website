"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { preload } from "react-dom";
import { CONTACT, NAV, PHOTOS, SIGN_IN_URL } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RollLink } from "./ui-bits";

/** The logo in teal for white backgrounds; same artwork as the original. */
export function Logo({ className }: { className?: string }) {
  return <Image src="/logo-finverra-ink.png" alt="Finverra, Finance with Trust" width={124} height={52} className={cn("h-[3.25rem] w-[7.75rem]", className)} />;
}

const LINKS = NAV.filter((n) => n.href !== "/");

type Item = { title: string; text: string; href: string };
type Menu = { intro: string; image: string; items: Item[] };
const MENUS: Record<string, Menu> = {
  "/about-us": {
    intro: "Who we are, where we are going and who leads us.",
    image: PHOTOS.aerial,
    items: [
      { title: "FINVERRA Holding Group", text: "Our group structure", href: "/about-us#holding" },
      { title: "Company background", text: "What FINVERRA Rwanda does", href: "/about-us#background" },
      { title: "Vision and mission", text: "Where we are going", href: "/about-us#vision-mission" },
      { title: "Board of Directors", text: "Strategy and governance", href: "/about-us#board" },
      { title: "Executive Management", text: "Day-to-day leadership", href: "/about-us#executive" },
    ],
  },
  "/services": {
    intro: "Two service components that take a business from idea to investment-ready.",
    image: PHOTOS.skyline,
    items: [
      { title: "INKINGI Facility", text: "Inkingi means “pillar”", href: "/services#inkingi" },
      { title: "HAMWE Cooperation", text: "Hamwe means “together”", href: "/services#hamwe" },
    ],
  },
  "/invest-in": {
    intro: "Projects reviewed by FINVERRA and ready to be presented to investors.",
    image: PHOTOS.founder,
    items: [
      { title: "Browse projects", text: "Public briefs of reviewed projects", href: "/invest-in#projects" },
      { title: "Access levels", text: "Public, free trial and full access", href: "/invest-in#access" },
      { title: "Getting started", text: "Five steps to full access", href: "/invest-in#getting-started" },
    ],
  },
  "/our-projects": {
    intro: "FINVERRA’s brands, products and technology solutions.",
    image: PHOTOS.review,
    items: [
      { title: "Digital Investment Platform", text: "Apply, pay and collaborate in one place", href: "/our-projects#platform" },
      { title: "CEO’s Summit Forum", text: "Business leaders meet every May", href: "/our-projects#summit" },
    ],
  },
};

const thumb = (image: string) => image.replace("w=1200", "w=600");

/** A white panel under the bar: a photo card for the page itself beside its sections. */
function MenuPanel({ href, label, menu, onPick }: { href: string; label: string; menu: Menu; onPick: () => void }) {
  return (
    // the top padding keeps the pointer "inside" while it travels down to the panel
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="absolute left-1/2 top-full w-[min(46rem,calc(100vw-2.5rem))] -translate-x-1/2 pt-3">
      <div className="grid grid-cols-[15rem_1fr] gap-2 rounded-[1.75rem] bg-white p-2 text-brand shadow-[0_1.75rem_3.5rem_-1.5rem_rgba(2,51,65,0.55)] ring-1 ring-brand/10">
        <Link href={href} onClick={onPick} className="group relative isolate flex min-h-[14rem] flex-col justify-end overflow-hidden rounded-[1.375rem] p-5 text-white">
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url("${thumb(menu.image)}")` }} />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,51,65,0.1),rgba(2,40,48,0.9))]" />
          <span className="text-[1.125rem] font-semibold tracking-tight">{label}</span>
          <span className="mt-1 text-[0.875rem] leading-snug text-white/85">{menu.intro}</span>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-sun">Overview<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" /></span>
        </Link>
        <ul className="flex flex-col justify-center py-1">
          {menu.items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onPick} className="group flex items-center gap-4 rounded-[1.125rem] px-4 py-3 transition-colors hover:bg-mint">
                <span aria-hidden="true" className="h-8 w-1 shrink-0 rounded-full bg-brand/10 transition-colors group-hover:bg-sun" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.90625rem] font-semibold tracking-tight">{item.title}</span>
                  <span className="block text-[0.875rem] leading-snug text-muted-foreground">{item.text}</span>
                </span>
                <ArrowUpRight aria-hidden="true" size="1.125rem" className="shrink-0 text-leaf opacity-0 transition duration-300 group-hover:rotate-45 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function SiteHeader() {
  // fetched ahead, so the photos are already there the first time a dropdown opens
  for (const m of Object.values(MENUS)) preload(thumb(m.image), { as: "image", fetchPriority: "low" });
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const close = () => { setOpen(false); setMenu(null); };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header onKeyDown={(e) => e.key === "Escape" && close()} className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <div
          onMouseLeave={() => { setMenu(null); setHover(null); }}
          className="on-dark pointer-events-auto relative z-20 mx-auto max-w-[75rem] rounded-[2rem] bg-brand text-white shadow-[0_1.125rem_2.5rem_-1.25rem_rgba(2,51,65,0.75)] ring-1 ring-white/10"
        >
          <nav aria-label="Main" className="flex h-16 items-center justify-between gap-3 pl-5 pr-2.5">
            <Link href="/" onClick={close} className="shrink-0 rounded-full">
              <Image src="/logo-finverra.png" alt="Finverra, Finance with Trust" width={105} height={44} loading="eager" className="h-[2.75rem] w-[6.5625rem]" />
            </Link>

            <ul className="hidden items-center lg:flex">
              {LINKS.map((n) => (
                <li
                  key={n.href}
                  onMouseEnter={() => { setHover(n.href); setMenu(MENUS[n.href] ? n.href : null); }}
                  onMouseLeave={() => setMenu(null)}
                  onFocus={() => setMenu(MENUS[n.href] ? n.href : null)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null); }}
                >
                  <div className="relative">
                    {hover === n.href && <motion.span layoutId="nav-hover" aria-hidden="true" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}
                    <Link
                      href={n.href}
                      onClick={close}
                      aria-current={path === n.href ? "page" : undefined}
                      className="relative flex min-h-10 items-center gap-1 px-2 text-[0.75rem] font-medium text-white/85 transition-colors hover:text-white aria-[current=page]:text-white xl:px-3 xl:text-[0.84375rem]"
                    >
                      {n.label}
                      {MENUS[n.href] && <ChevronDown aria-hidden="true" size="0.875rem" className={cn("transition-transform duration-300", menu === n.href && "rotate-180 text-sun")} />}
                    </Link>
                    {path === n.href && <motion.span layoutId="nav-here" aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-[0.1875rem] rounded-full bg-sun" />}
                  </div>
                  <AnimatePresence>
                    {menu === n.href && !open && <MenuPanel href={n.href} label={n.label} menu={MENUS[n.href]} onPick={close} />}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            <div onMouseEnter={() => setHover(null)} className="flex items-center gap-3">
              <RollLink href="/join" look="sun" className="hidden sm:inline-flex">Join Now</RollLink>
              <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="relative size-11 shrink-0 rounded-full bg-white/10 lg:hidden">
                <span className={cn("absolute left-3 h-0.5 w-5 rounded bg-white transition-all duration-300", open ? "top-[1.3125rem] rotate-45" : "top-[1.0625rem]")} />
                <span className={cn("absolute right-3 h-0.5 rounded bg-sun transition-all duration-300", open ? "left-3 top-[1.3125rem] w-5 -rotate-45" : "top-[1.5625rem] w-3.5")} />
              </button>
            </div>
          </nav>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ clipPath: "circle(0% at calc(100% - 42px) 44px)" }}
              animate={{ clipPath: "circle(150% at calc(100% - 42px) 44px)" }}
              exit={{ clipPath: "circle(0% at calc(100% - 42px) 44px)" }}
              transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
              className="on-dark pointer-events-auto fixed inset-0 z-10 flex h-dvh flex-col overflow-y-auto bg-brand px-6 pb-8 pt-28 text-white lg:hidden"
            >
              <ul>
                {[...NAV, { href: "/join", label: "Join Now" }].map((n, i) => (
                  <motion.li key={n.href} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 + i * 0.05 }} className="border-b border-white/12">
                    <Link href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined} className="flex items-center justify-between gap-3 py-3.5 text-[1.25rem] font-medium tracking-tight aria-[current=page]:text-sun">
                      {n.label}<ArrowRight aria-hidden="true" className="size-5 shrink-0 text-sun" />
                    </Link>
                    {MENUS[n.href] && (
                      <ul className="-mt-1 flex flex-wrap gap-2 pb-4">
                        {MENUS[n.href].items.map((item) => (
                          <li key={item.href}><Link href={item.href} onClick={close} className="inline-flex min-h-10 items-center rounded-full bg-white/10 px-3.5 text-[0.9375rem] text-white/90">{item.title}</Link></li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-3 pt-8 text-[0.875rem]">
                <p className="flex gap-6 font-semibold"><a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}>{CONTACT.phone}</a><Link href={SIGN_IN_URL} onClick={close}>Sign in</Link></p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
