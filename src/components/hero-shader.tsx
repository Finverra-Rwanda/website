"use client";

import { ChromaFlow, FilmGrain, FlutedGlass, Shader, Swirl } from "shaders/react";

/** The template's shader stack: green glass at rest, FINVERRA yellow where the mouse moves. Telemetry is off. */
export default function HeroShader({ onUnavailable }: { onUnavailable: () => void }) {
  return (
    <Shader disableTelemetry onUnavailable={onUnavailable} className="size-full">
      <Swirl colorA="#ffffff" colorB="#a9e6cf" detail={1.7} speed={0.6} />
      <ChromaFlow baseColor="#ffffff" downColor="#ffec00" leftColor="#2fbd8b" rightColor="#1497ac" upColor="#ffec00" momentum={13} radius={3.5} />
      {/* frequency sets the flute width (higher is narrower). Lowering refraction, aberration or highlight loses the glass look. */}
      <FlutedGlass aberration={0.61} angle={31} frequency={14} highlight={0.12} highlightSoftness={0} lightAngle={-90} refraction={4} shape="rounded" softness={1} speed={0.15} />
      <FilmGrain strength={0.05} />
    </Shader>
  );
}
