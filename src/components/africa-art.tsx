import africa from "@/lib/africa.json";
import { cn } from "@/lib/utils";

/** Flat version of the shard mark with a photograph showing through. Pieces slide into place on load. */
export function AfricaArt({ photo, className }: { photo: string; className?: string }) {
  const id = `africa-${photo.match(/photo-[\w-]+/)?.[0] ?? "art"}`;
  const { width: w, height: h } = africa;
  return (
    <svg aria-hidden="true" viewBox={`-8 -8 ${w + 16} ${h + 16}`} className={cn("overflow-visible", className)}>
      <defs>
        <pattern id={id} patternUnits="userSpaceOnUse" width={w} height={h}>
          <image href={photo} width={w} height={h} preserveAspectRatio="xMidYMid slice" />
        </pattern>
      </defs>
      {africa.shards.map((s, i) => (
        <polygon
          key={i}
          points={s.points.join(" ")}
          fill={s.yellow ? "#ffec00" : `url(#${id})`}
          stroke={s.yellow ? "#ffec00" : "#fff"}
          strokeWidth={0.8}
          className="shard-in"
          style={{ animationDelay: `${s.yellow ? 0.9 : (i % 7) * 0.09}s`, ["--dx" as string]: `${(s.points[0][0] - w / 2) * 0.5}px`, ["--dy" as string]: `${(s.points[0][1] - h / 2) * 0.5}px` }}
        />
      ))}
    </svg>
  );
}
