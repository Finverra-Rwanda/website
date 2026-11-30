"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, Briefcase, Cpu, GraduationCap, HeartPulse, Lock, MapPin, Sprout, type LucideIcon } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/lib/content";

/** Stands in for a project photo that has not been supplied, so no stock picture poses as the project. */
const SECTOR_ICONS: Record<string, LucideIcon> = { "Medical Health": HeartPulse, "Agri-Business": Sprout, Electronic: Cpu, Education: GraduationCap };

/** Investment project postcards as an open list: the public brief only, investor-only details stay locked. */
export function ProjectRows({ projects, filter, href = "/join#investor", locked = "Funding and details: investors" }: { projects: Project[]; filter?: boolean; href?: string; locked?: string }) {
  const [sector, setSector] = useState("All");
  const sectors = ["All", ...new Set(projects.map((p) => p.sector))];
  const shown = sector === "All" ? projects : projects.filter((p) => p.sector === sector);

  if (!projects.length) return <p className="py-10 text-center text-[0.9375rem] text-muted-foreground">No opportunities are published right now. Please check back soon.</p>;
  return (
    <>
      {filter && sectors.length > 2 && (
        <div role="group" aria-label="Filter by sector" className="mb-6 flex flex-wrap gap-x-8 gap-y-1">
          {sectors.map((s) => (
            <button key={s} type="button" aria-pressed={sector === s} onClick={() => setSector(s)} className="min-h-11 border-b-[0.1875rem] border-transparent text-[0.9375rem] font-semibold text-brand/45 transition-colors hover:text-brand aria-pressed:border-leaf aria-pressed:text-brand">
              {s}
            </button>
          ))}
        </div>
      )}
      <p aria-live="polite" className="sr-only">{shown.length} projects shown</p>
      <ul className="border-t border-brand/15">
        {shown.map((p) => {
          const Icon = SECTOR_ICONS[p.sector] ?? Briefcase;
          return (
          <li key={p.id} data-project className="reveal border-b border-brand/15">
            <Link href={href} className="group relative isolate flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:gap-7 sm:px-3">
              <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[linear-gradient(90deg,#def5eb,rgba(222,245,235,0))] transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-mint ring-4 ring-white transition-[width] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:sm:w-44 group-focus-visible:sm:w-44">
                {p.image ? <img src={p.image} alt="" loading="lazy" className="size-full object-cover" /> : <Icon aria-hidden="true" strokeWidth={1.5} className="absolute inset-0 m-auto size-9 text-leaf" />}
              </span>
              <span className="min-w-0 flex-1">
                <em className="block font-serif text-[1.6875rem] italic leading-none text-leaf">{p.sector}</em>
                <span className="mt-1.5 block text-[1.0625rem] font-semibold tracking-tight text-brand">{p.title}</span>
                <span className="mt-1 line-clamp-2 max-w-2xl text-[0.84375rem] leading-relaxed text-muted-foreground">{p.summary}</span>
                <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.78125rem] text-muted-foreground">
                  {p.location && <span className="flex items-center gap-1"><MapPin aria-hidden="true" size="0.8125rem" />{p.location}</span>}
                  {p.stage && <span>{p.stage}</span>}
                  <span className="flex items-center gap-1 font-medium text-accent"><Lock aria-hidden="true" size="0.75rem" />{locked}</span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3 text-[0.8125rem] font-semibold text-brand">
                More details<span className="sr-only">: {p.title}</span>
                <span className="grid size-11 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight aria-hidden="true" size="1.125rem" /></span>
              </span>
            </Link>
          </li>
          );
        })}
      </ul>
    </>
  );
}
