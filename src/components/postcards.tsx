"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "motion/react";
import { Lock, RotateCw } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type RefObject } from "react";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { btnSun, display } from "./ui-bits";

const face = "absolute inset-0 bg-[#fffdf6] text-teal-950 shadow-[0_30px_50px_-28px_rgba(1,31,40,.75)] [backface-visibility:hidden]";
// where each card lands on the desk (wide screens)
const SPOTS = ["lg:left-0 lg:top-8 lg:-rotate-6", "lg:right-0 lg:top-0 lg:rotate-3", "lg:left-[27%] lg:top-[22rem] lg:-rotate-1"];

function Postmark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className="size-24 text-teal-950/70">
      <defs><path id="pm" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" /></defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="60" cy="60" r="52" /><circle cx="60" cy="60" r="31" /></g>
      <text fontSize="11.5" fontWeight="700" letterSpacing="2.4" fill="currentColor"><textPath href="#pm">FINVERRA · KIGALI · RWANDA ·</textPath></text>
      <path d="M60 46l13 24H47Z" fill="currentColor" />
    </svg>
  );
}

function Postcard({ project: p }: { project: Project }) {
  const [turned, setTurned] = useState(false);
  const facts = [["Sector", p.sector], ["Stage", p.stage], ["Place", p.location]].filter(([, v]) => v);
  return (
    <article className="h-[31rem] w-full [perspective:1600px] md:h-[21rem]">
      <motion.div animate={{ rotateY: turned ? 180 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 15 }} className="relative size-full [transform-style:preserve-3d]">
        {/* picture side */}
        <div inert={turned} className={cn(face, "p-3")}>
          <div className="relative size-full overflow-hidden bg-teal-900 text-white">
            {p.image && <img src={p.image} alt="" loading="lazy" draggable={false} className="size-full object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/10 to-transparent" />
            {p.sample && <span className="absolute left-3 top-3 bg-sun px-3 py-1 text-xs font-bold text-teal-900">Sample</span>}
            <div className="absolute inset-x-4 bottom-3 pr-32">
              <p className="font-hand text-3xl leading-none text-sun">Invest in</p>
              <h3 className={cn(display, "mt-1 break-words text-[clamp(1.6rem,3vw,2.4rem)]")}>{p.sector}</h3>
              <p className="mt-1.5 line-clamp-1 text-sm text-white/80">{p.title}</p>
            </div>
            <span aria-hidden="true" className="stamp absolute right-3 top-3 grid h-[96px] w-[72px] rotate-3 bg-[#fffdf6] p-2">
              <span className="grid place-items-center bg-sun"><span className="tri size-8 bg-teal-900" /></span>
            </span>
            <span className="absolute right-12 top-14 -rotate-12 text-white [&_svg]:text-white/85"><Postmark /></span>
            <button type="button" onClick={() => setTurned(true)} className="facet absolute bottom-3 right-3 flex min-h-11 items-center gap-2 bg-white px-4 text-sm font-bold text-teal-900 hover:bg-sun">
              <RotateCw aria-hidden="true" className="size-4" /> Turn over<span className="sr-only">: {p.title}</span>
            </button>
          </div>
        </div>

        {/* written side */}
        <div inert={!turned} className={cn(face, "grid gap-4 p-5 [transform:rotateY(180deg)] md:grid-cols-[1fr_1px_1fr] md:gap-5")}>
          <div className="min-h-0">
            <p className="font-hand text-3xl leading-none text-teal-700">Dear investor,</p>
            <p className="mt-2 line-clamp-6 font-hand text-[1.4rem] leading-7">{p.summary}</p>
          </div>
          <span aria-hidden="true" className="h-px bg-teal-950/20 md:h-auto" />
          <div className="flex min-h-0 flex-col">
            <p className="truncate text-right font-mono text-xs font-bold text-teal-700">{p.reference || "FINVERRA"}</p>
            <dl className="mt-2 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-b border-teal-950/20 py-1.5"><dt className="opacity-60">{k}</dt><dd className="truncate font-semibold">{v}</dd></div>
              ))}
              <div className="flex justify-between gap-3 border-b border-teal-950/20 py-1.5"><dt className="opacity-60">Funding &amp; details</dt><dd className="flex items-center gap-1.5 font-semibold"><Lock aria-hidden="true" className="size-3.5" /> Investors only</dd></div>
            </dl>
            <div className="mt-auto flex items-center gap-3 pt-3">
              <Link href="/join#investor" className={cn(btnSun, "min-h-11 flex-1 px-3 text-sm")}>Request access</Link>
              <button type="button" onClick={() => setTurned(false)} aria-label={`Show picture: ${p.title}`} className="grid size-11 shrink-0 place-items-center rounded-full border border-teal-950/30 hover:bg-sun"><RotateCw aria-hidden="true" className="size-4" /></button>
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

function Loose({ project, desk, index, onLift, z }: { project: Project; desk: RefObject<HTMLDivElement | null>; index: number; onLift: () => void; z: number }) {
  const [wide, setWide] = useState(false);
  return (
    <motion.div
      // dragging is for wide screens only, so phones can always scroll past
      drag={wide}
      onPointerEnter={() => setWide(window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches)}
      onPointerDown={onLift}
      dragConstraints={desk}
      dragElastic={0.12}
      whileDrag={{ scale: 1.05 }}
      style={{ zIndex: z }}
      className={cn("lg:absolute lg:w-[31rem] lg:max-w-[48%] lg:cursor-grab lg:active:cursor-grabbing", SPOTS[index % 3])}
    >
      <Postcard project={project} />
    </motion.div>
  );
}

/** Three postcards tossed on a desk: drag them about, turn them over. */
export function PostcardDesk({ projects }: { projects: Project[] }) {
  const desk = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<string[]>([]);
  if (!projects.length) return <Empty />;
  return (
    <div ref={desk} className="relative grid gap-8 md:mx-auto md:max-w-xl lg:block lg:h-[45rem] lg:max-w-none">
      {projects.slice(0, 3).map((p, i) => (
        <Loose key={p.id} project={p} desk={desk} index={i} z={order.indexOf(p.id) + 2} onLift={() => setOrder((o) => [...o.filter((id) => id !== p.id), p.id])} />
      ))}
    </div>
  );
}

const Empty = () => <p className="py-10 text-center text-lg">No opportunities are published right now. Please check back soon.</p>;

/** The full catalogue with a sector filter. */
export function Postcards({ projects }: { projects: Project[] }) {
  const [sector, setSector] = useState("All");
  const sectors = ["All", ...new Set(projects.map((p) => p.sector))];
  const shown = sector === "All" ? projects : projects.filter((p) => p.sector === sector);
  if (!projects.length) return <Empty />;
  return (
    <>
      {sectors.length > 2 && (
        <div role="group" aria-label="Filter by sector" className="mb-12 flex flex-wrap gap-x-8 gap-y-2">
          {sectors.map((s) => (
            <button key={s} type="button" aria-pressed={sector === s} onClick={() => setSector(s)} className="min-h-12 border-b-4 border-transparent font-display text-xl font-bold opacity-55 transition hover:opacity-100 aria-pressed:border-sun aria-pressed:opacity-100 sm:text-3xl">
              {s}
            </button>
          ))}
        </div>
      )}
      <p aria-live="polite" className="sr-only">{shown.length} projects shown</p>
      <div className="grid gap-x-10 gap-y-14 md:mx-auto md:max-w-xl lg:max-w-none lg:grid-cols-2">
        {shown.map((p, i) => (
          <motion.div layout key={p.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, rotate: i % 2 ? 1.6 : -1.6 }} whileHover={{ rotate: 0, y: -6 }}>
            <Postcard project={p} />
          </motion.div>
        ))}
      </div>
    </>
  );
}
