"use client";

import type { ReactNode } from "react";
import GradientBlinds from "@/components/reactbits/GradientBlinds";
import { cn } from "@/lib/utils";

/** A green and teal React Bits Gradient Blinds panel. Full width by default; round it through className for a box. */
export function BlindsBand({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("on-dark relative isolate overflow-hidden bg-[#043b3c] text-white", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 mix-blend-lighten">
        <GradientBlinds gradientColors={["#0a6e8a", "#4fe0b0", "#119c8a", "#9af0d0"]} angle={18} blindCount={22} blindMinWidth={64} noise={0.18} spotlightRadius={0.6} spotlightOpacity={0.45} shine={0.6} relief={0.5} glow={0.7} sway={0.3} lightColor="#c4fbe6" mixBlendMode="normal" />
      </div>
      {/* keeps text contrast steady whatever the blinds are doing */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_50%,rgba(3,45,50,0.82),rgba(3,45,50,0.2))]" />
      {children}
    </div>
  );
}
