import Image from "next/image";
import Link from "next/link";
import { CONTACT, NAV, PLATFORM_URL } from "@/lib/content";
import { display } from "./ui-bits";

export function SiteFooter() {
  const tel = `tel:${CONTACT.phone.replace(/\s+/g, "")}`;
  return (
    <footer className="on-dark overflow-hidden bg-teal-950 text-white/75">
      <div className="mx-auto max-w-[90rem] px-5 pt-20 sm:px-10">
        <p className={`${display} text-[clamp(3.5rem,13.5vw,12rem)] text-white`}>
          Finance with <span className="text-sun">Trust.</span>
        </p>
        <div className="mt-14 grid gap-12 border-t border-white/15 py-12 md:grid-cols-[1.2fr_1.4fr_1fr]">
          <div>
            <Image src="/logo-finverra.png" alt="Finverra" width={180} height={75} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">Helping innovative and impactful businesses in Rwanda access funding and professional support for their growth.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid gap-x-8 gap-y-3 font-display text-lg font-bold text-white sm:grid-cols-2">
              {[...NAV, { href: "/join", label: "Join Now" }, { href: "/#book", label: "Book an Appointment" }].map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:text-sun">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <address className="space-y-3 text-sm not-italic">
            <a href={tel} className="block font-display text-2xl font-bold text-sun">{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="block hover:text-sun">{CONTACT.email}</a>
            <p>{CONTACT.city}<br />{CONTACT.hours}</p>
            <p className="flex gap-5 pt-1">
              {CONTACT.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-sun">{s.label}</a>)}
            </p>
          </address>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/15 py-6 text-xs">
          <p>© 2026 FINVERRA Rwanda Ltd. All rights reserved.</p>
          {/* the current site's policy PDF; move it into /public before the old app is retired */}
          <a href={`${PLATFORM_URL}/assets/PRIVACY%20POLICY%20_%20TERMS%20OF%20REGULATION-DR4AJmOo.pdf`} target="_blank" rel="noreferrer" className="hover:text-sun">Privacy Policy &amp; Terms</a>
        </div>
      </div>
    </footer>
  );
}
