import Link from "next/link";
import { CONTACT, NAV, PLATFORM_URL } from "@/lib/content";
import { Logo } from "./site-header";
import { wrap } from "./ui-bits";

export function SiteFooter() {
  const link = "text-muted-foreground transition-colors hover:text-leaf";
  const head = "text-[0.8125rem] font-bold text-brand";
  return (
    <footer className="relative bg-[linear-gradient(180deg,#fff,#e5f6ee)] text-[0.84375rem]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,transparent,#2fbd8b,#ffec00,#0a6e8a,transparent)]" />
      <div className={`${wrap} grid gap-9 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]`}>
        <div>
          <Logo />
          <p className="mt-5 max-w-xs leading-relaxed text-muted-foreground">Reshaping Rwanda’s investment environment by assisting innovative, creative and impactful businesses to access funding and professional support for their growth.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className={head}>Explore</h2>
          <ul className="mt-3 space-y-2">
            {NAV.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className={head}>Get started</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/join#entrepreneur" className={link}>Entrepreneur account</Link></li>
            <li><Link href="/join#investor" className={link}>Investor account</Link></li>
            <li><Link href="/#book" className={link}>Book an appointment</Link></li>
            <li><Link href="/#faq" className={link}>Common questions</Link></li>
          </ul>
        </div>
        <address className="not-italic">
          <h2 className={head}>Contact</h2>
          <ul className="mt-3 space-y-2">
            <li><a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className={link}>{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className={link}>{CONTACT.email}</a></li>
            <li className="text-muted-foreground">{CONTACT.city}<br />{CONTACT.hours}</li>
          </ul>
          <p className="mt-3 flex gap-4">
            {CONTACT.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={link}>{s.label}</a>)}
          </p>
        </address>
      </div>
      <div className={`${wrap} flex flex-wrap justify-between gap-3 border-t border-brand/10 py-5 text-[0.78125rem] text-muted-foreground`}>
        <p>© 2026 FINVERRA Rwanda Ltd. All rights reserved.</p>
        {/* the current site's policy PDF; move it into /public before the old app is retired */}
        <a href={`${PLATFORM_URL}/assets/PRIVACY%20POLICY%20_%20TERMS%20OF%20REGULATION-DR4AJmOo.pdf`} target="_blank" rel="noreferrer" className={link}>Privacy Policy &amp; Terms</a>
      </div>
    </footer>
  );
}
