"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** For the public site's header and footer: the account screens have their own. */
export function PublicOnly({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/portal") ? null : children;
}
