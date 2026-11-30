"use client";

import { ChevronDown, KeyRound, LogOut, Menu as MenuIcon, UserRound, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DASHBOARDS, type Dashboard } from "@/lib/portal";
import { cn } from "@/lib/utils";

const item = "flex min-h-11 items-center gap-2.5 rounded-full px-4 text-[0.84375rem] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white aria-[current=page]:text-sun";

/** A click-to-open dropdown that closes on a choice, Escape or a click elsewhere. */
function Dropdown({ button, label, panel, children, align = "center" }: { button: ReactNode; label?: string; panel?: string; children: ReactNode; align?: "center" | "end" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    // on the document: Safari does not focus a clicked button, so the key may not come from inside
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (ref.current?.contains(document.activeElement)) ref.current.querySelector("button")?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  return (
    <div ref={ref} className="relative" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[0.84375rem] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white">
        {button}
        <ChevronDown aria-hidden="true" className={cn("size-3.5 transition-transform duration-300", open && "rotate-180 text-sun")} />
      </button>
      {open && (
        <div onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }} className={cn("fade-in absolute top-full z-30 pt-[1.125rem]", align === "end" ? "right-0" : "left-1/2 -translate-x-1/2")}>
          <div className={cn("w-[15rem] rounded-[1.5rem] bg-brand p-2 text-white shadow-[0_1.375rem_2.5rem_-1.125rem_rgba(2,51,65,0.6)] ring-1 ring-white/10", panel)}>{children}</div>
        </div>
      )}
    </div>
  );
}

export function DashboardNav({ which }: { which: Dashboard }) {
  const { home, user, nav, account } = DASHBOARDS[which];
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const here = (href: string) => (path === href ? "page" : undefined);
  const under = <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-sun" />;
  const top = (href: string, label: string) => (
    <li key={href} className="relative">
      <Link href={href} aria-current={here(href)} className="flex min-h-11 items-center rounded-full px-3 text-[0.84375rem] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white aria-[current=page]:text-white">{label}</Link>
      {here(href) && under}
    </li>
  );
  const everything = [{ href: home, label: "Home" }, ...nav.flatMap((n) => ("items" in n ? n.items : [n]))];
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5">
      <div className="on-dark mx-auto max-w-[75rem] rounded-[2rem] bg-brand text-white shadow-[0_1.125rem_2.5rem_-1.25rem_rgba(2,51,65,0.75)]">
        <nav aria-label="Dashboard" className="flex h-16 items-center justify-between gap-2 pl-5 pr-2.5">
          <Link href={home} className="shrink-0 rounded-full">
            <Image src="/logo-finverra.png" alt="Finverra dashboard home" width={105} height={44} loading="eager" className="h-[2.75rem] w-[6.5625rem]" />
          </Link>
          <ul className="hidden items-center lg:flex">
            {top(home, "Home")}
            {nav.map((n) =>
              "items" in n ? (
                <li key={n.label} className="relative">
                  <Dropdown button={n.label}>
                    <ul>{n.items.map((a) => <li key={a.href}><Link href={a.href} aria-current={here(a.href)} className={item}>{a.label}</Link></li>)}</ul>
                  </Dropdown>
                  {n.items.some((a) => here(a.href)) && under}
                </li>
              ) : top(n.href, n.label),
            )}
          </ul>
          <div className="flex items-center gap-1">
            <Dropdown
              align="end"
              label={`Account menu for ${user.name}`}
              button={<><span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-sun text-[0.8125rem] font-bold text-brand">{user.initials}</span><span className="hidden xl:inline">{user.first}</span></>}
            >
              <p className="px-4 pb-3 pt-2 text-[0.84375rem] font-semibold">{user.name}<span className="block break-all text-[0.75rem] font-normal text-white/60">{user.email}</span></p>
              <ul className="border-t border-white/12 pt-1">
                {[...account, { href: "/portal", label: "Log out" }].map(({ href, label }) => {
                  const Icon = label === "Log out" ? LogOut : label === "Change password" ? KeyRound : UserRound;
                  return <li key={href}><Link href={href} aria-current={here(href)} className={item}><Icon aria-hidden="true" className="size-4" />{label}</Link></li>;
                })}
              </ul>
            </Dropdown>
            <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="dashboard-menu" aria-label={menu ? "Close menu" : "Open menu"} className="grid size-11 place-items-center rounded-full bg-white/10 lg:hidden">
              {menu ? <X aria-hidden="true" className="size-5" /> : <MenuIcon aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </nav>
        {menu && (
          <ul id="dashboard-menu" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMenu(false); }} className="border-t border-white/12 p-2 lg:hidden">
            {everything.map((l) => <li key={l.href}><Link href={l.href} aria-current={here(l.href)} className={item}>{l.label}</Link></li>)}
          </ul>
        )}
      </div>
    </header>
  );
}
