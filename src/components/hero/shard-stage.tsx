"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "@/components/reactbits/CountUp";
import { HERO_PHOTO, IMPACT } from "@/lib/content";
import { cn } from "@/lib/utils";
import { AfricaArt } from "../africa-art";

// Which shard each figure is tied to, and where its label sits on wide screens.
const PINS = [
  { shard: 0, label: 1, side: "left", place: "lg:left-0 lg:top-[13%]" },
  { shard: 3, label: 0, side: "right", place: "lg:right-0 lg:top-[8%]" },
  { shard: 10, label: 2, side: "right", place: "lg:right-0 lg:bottom-[17%]" },
  { shard: 8, label: 3, side: "left", place: "lg:left-[2%] lg:bottom-[13%]" },
] as const;

export function ShardStage({ stats, className }: { stats?: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLElement | null)[]>([]);
  const lines = useRef<(SVGPathElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    import("./shard-scene")
      .then(({ createShardScene }) => {
        if (gone || !canvas.current) return;
        stop = createShardScene({
          canvas: canvas.current,
          photo: HERO_PHOTO,
          anchors: stats ? PINS.map((p) => p.shard) : [],
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onFrame: (points) => {
            const area = box.current?.getBoundingClientRect();
            const view = canvas.current?.getBoundingClientRect();
            if (!area || !view) return;
            points.forEach((pt, i) => {
              const el = labels.current[i];
              if (!el) return;
              const r = el.getBoundingClientRect();
              const left = PINS[i].side === "left";
              const sx = (left ? r.right + 10 : r.left - 10) - area.left;
              const sy = r.top - area.top + 28;
              const x = pt.x + view.left - area.left;
              const y = pt.y + view.top - area.top;
              lines.current[i]?.setAttribute("d", `M${sx} ${sy}H${sx + (x - sx) * 0.4}L${x} ${y}`);
              dots.current[i]?.setAttribute("cx", String(x));
              dots.current[i]?.setAttribute("cy", String(y));
            });
          },
        });
      })
      .catch(() => setFailed(true));
    return () => { gone = true; stop?.(); };
  }, [stats]);

  return (
    <div ref={box} className={cn("relative", className)}>
      <div className={cn("relative h-[420px] sm:h-[520px]", stats ? "lg:absolute lg:inset-0 lg:h-auto" : "lg:h-full")}>
        {failed ? <AfricaArt photo={HERO_PHOTO} className="size-full" /> : <canvas ref={canvas} aria-hidden="true" className="size-full" />}
      </div>
      {stats && (
        <>
          <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block", failed && "!hidden")}>
            {PINS.map((p, i) => (
              <g key={p.shard} className="line-in" style={{ animationDelay: `${2.6 + i * 0.25}s` }}>
                <path ref={(el) => { lines.current[i] = el; }} fill="none" stroke="#ffec00" strokeWidth={1.5} />
                <circle ref={(el) => { dots.current[i] = el; }} r={5} fill="#ffec00" stroke="#023341" strokeWidth={2} />
              </g>
            ))}
          </svg>
          <h2 className="line-in mb-5 flex items-center gap-2.5 !font-sans text-sm font-semibold text-sun lg:absolute lg:bottom-0 lg:right-0 lg:mb-0" style={{ animationDelay: "3.4s" }}><span aria-hidden="true" className="tri size-3 bg-current" />Our impact</h2>
          <ul className="relative grid grid-cols-2 gap-x-6 gap-y-6 lg:static">
            {PINS.map((p, i) => {
              const s = IMPACT[p.label];
              return (
                <li key={s.label} ref={(el) => { labels.current[i] = el; }} className={cn("line-in border-t-2 border-sun pt-2 lg:absolute lg:w-40 lg:border-t-0 lg:pt-0", p.side === "left" && "lg:text-right", p.place)} style={{ animationDelay: `${2.4 + i * 0.25}s` }}>
                  <p className="font-display text-5xl font-extrabold leading-none text-white">
                    <span className="sr-only">{s.value} or more</span>
                    <span aria-hidden="true"><CountUp to={s.value} duration={2.4} delay={2.5 + i * 0.25} /><span className="text-sun">+</span></span>
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-white/70">{s.label}</p>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
