"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, Lock, MapPin } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/lib/content";

/** The project's own initials stand in until its logo or photo is supplied, so no stock picture poses as the project. */
const initials = (title: string) => title.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function ProjectPicture({ project }: { project: Project }) {
  if (project.image) return <img src={project.image} alt="" loading="lazy" className="size-full object-cover" />;
  if (project.logo) return <img src={project.logo} alt={`${project.title} logo`} loading="lazy" className="size-full bg-white object-contain p-1.5" />;
  return <span aria-hidden="true" className="grid size-full place-items-center bg-[linear-gradient(135deg,#023341,#0b6655)] font-serif text-[1.625rem] italic text-[#ffec00]">{initials(project.title)}</span>;
}

/** Investment project postcards in a grid: the public brief only, investor-only details stay locked. */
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
      {/* each project as a postcard: its logo in a stamp, a postmark, the public brief and the locked details */}
      <ul className="grid gap-5 md:grid-cols-2">
        {shown.map((p) => (
          <li key={p.id} data-project className="reveal">
            <Link href={href} className="group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[0_1rem_2.25rem_-1.75rem_rgba(2,51,65,0.55)] ring-1 ring-brand/8 transition duration-500 hover:-translate-y-1 hover:shadow-[0_1.75rem_3rem_-1.75rem_rgba(2,51,65,0.6)] hover:ring-leaf/35 sm:p-7">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[repeating-linear-gradient(90deg,#023341_0_1.25rem,#ffec00_1.25rem_2.5rem,#22c08a_2.5rem_3.75rem)] opacity-80" />
              <span aria-hidden="true" className="absolute -right-20 -top-20 -z-10 size-56 rounded-full bg-[radial-gradient(circle,rgba(34,192,138,0.12),transparent_70%)] transition-transform duration-700 group-hover:scale-125" />
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <em className="block font-serif text-[1.5rem] italic leading-none text-leaf">{p.sector}</em>
                  <h3 className="mt-2 text-[1.125rem] font-semibold tracking-tight text-brand">{p.title}</h3>
                </div>
                {/* the stamp: a perforated frame around the logo, with a postmark crossing its corner */}
                <span className="relative shrink-0">
                  <span className="block rotate-3 rounded-[0.625rem] border-2 border-dashed border-brand/25 bg-white p-1.5 transition-transform duration-500 group-hover:rotate-0">
                    <span className="block size-[4.25rem] overflow-hidden rounded-[0.375rem] bg-mint"><ProjectPicture project={p} /></span>
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 60 24" className="absolute -bottom-2 -left-7 w-14 text-brand/30">
                    <path d="M2 6 q7 -5 14 0 t14 0 t14 0 t14 0 M2 12 q7 -5 14 0 t14 0 t14 0 t14 0 M2 18 q7 -5 14 0 t14 0 t14 0 t14 0" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </span>
              </div>
              <p className="mt-3 line-clamp-2 text-[0.84375rem] leading-relaxed text-muted-foreground">{p.summary}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-[0.75rem] font-medium">
                {p.location && <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-1 text-brand"><MapPin aria-hidden="true" size="0.75rem" />{p.location}</span>}
                {p.stage && <span className="rounded-full bg-[#fff8b8] px-2.5 py-1 text-brand">{p.stage}</span>}
                <span className="inline-flex items-center gap-1 rounded-full bg-brand/5 px-2.5 py-1 text-accent"><Lock aria-hidden="true" size="0.6875rem" />{locked}</span>
                <span className="ml-auto inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-brand">
                  More details<span className="sr-only">: {p.title}</span>
                  <span className="grid size-9 place-items-center rounded-full bg-brand text-white transition duration-500 group-hover:rotate-45 group-hover:bg-leaf"><ArrowUpRight aria-hidden="true" size="1rem" /></span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
