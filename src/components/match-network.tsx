import { PHOTOS } from "@/lib/content";
import { cn } from "@/lib/utils";

const FARM = "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=400&q=70";

// positions are percentages of a square; businesses on the left flow in, investors on the right receive
const NODES = [
  { x: 17, y: 21, size: 28, image: PHOTOS.review, label: "Entrepreneurs", from: "left", delay: "0s" },
  { x: 15, y: 76, size: 21, image: FARM, label: "Their projects", from: "left", delay: "1.4s" },
  { x: 83, y: 19, size: 24, image: PHOTOS.founder, label: "Investors", from: "right", delay: ".7s" },
  { x: 82, y: 75, size: 28, image: PHOTOS.meeting, label: "Discussions", from: "right", delay: "2.1s" },
] as const;

const curve = (n: (typeof NODES)[number]) =>
  n.from === "left" ? `M${n.x} ${n.y} C ${n.x + 24} ${n.y}, 30 50, 50 50` : `M50 50 C 70 50, ${n.x - 24} ${n.y}, ${n.x} ${n.y}`;

/** What the platform does, as a picture: projects go in, FINVERRA reviews them, investors receive them. */
export function MatchNetwork({ className }: { className?: string }) {
  return (
    <figure className={cn("relative mx-auto aspect-square w-full max-w-[32.5rem]", className)}>
      <figcaption className="sr-only">Entrepreneurs submit projects, FINVERRA reviews them, and investors receive them and start discussions.</figcaption>
      <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id="flow" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="90" y2="0">
            <stop offset="0" stopColor="#0a6e8a" />
            <stop offset="1" stopColor="#18a878" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="23" fill="none" stroke="#e6cf00" strokeWidth=".5" strokeDasharray="1.2 1.6" className="spin-slow" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="#0a6e8a" strokeOpacity=".18" strokeWidth=".25" />
        {NODES.map((n, i) => (
          <g key={n.label}>
            <path d={curve(n)} fill="none" stroke="url(#flow)" strokeWidth=".45" className="flow-line" />
            {/* travelling dots are round dashes on the line itself, so they can never sit anywhere else */}
            <path d={curve(n)} fill="none" stroke="#023341" strokeWidth="2.9" strokeLinecap="round" pathLength={100} strokeDasharray="0.01 49.99" className="travel" style={{ animationDelay: `-${i * 0.9}s` }} />
            <path d={curve(n)} fill="none" stroke="#ffec00" strokeWidth="2" strokeLinecap="round" pathLength={100} strokeDasharray="0.01 49.99" className="travel" style={{ animationDelay: `-${i * 0.9}s` }} />
          </g>
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="grid size-28 place-items-center rounded-full bg-white shadow-[0_0_0_0.625rem_rgba(255,255,255,0.5),0_1.5rem_3.125rem_-1.125rem_rgba(2,80,65,0.55)] sm:size-32">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.png" alt="" className="w-[58%]" />
        </div>
        <p className="mt-4 rounded-2xl bg-white/90 px-3 py-1.5 text-[0.78125rem] font-semibold leading-tight text-brand shadow-sm backdrop-blur">Reviewed by<br />FINVERRA</p>
      </div>

      {NODES.map((n) => (
        <div key={n.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${n.size}%` }}>
          <div className="float" style={{ animationDelay: n.delay }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={n.image} alt="" className="aspect-square w-full rounded-full object-cover shadow-[0_1.375rem_2.5rem_-1.125rem_rgba(2,51,65,0.6)] ring-4 ring-white" />
            <p className="absolute left-1/2 top-full mt-2.5 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[0.78125rem] font-semibold text-brand shadow-sm backdrop-blur">
              <span aria-hidden="true" className="size-2 rounded-full bg-sun ring-1 ring-brand/40" />{n.label}
            </p>
          </div>
        </div>
      ))}
    </figure>
  );
}
