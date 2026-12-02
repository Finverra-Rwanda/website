import type { SVGProps } from "react";

// Brand marks drawn inline: the icon set in use has no logos for these networks.
const ICONS: Record<string, (p: SVGProps<SVGSVGElement>) => React.ReactElement> = {
  Instagram: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M13.5 21.5v-7.6h2.6l.4-3h-3V9c0-.9.3-1.5 1.6-1.5h1.6V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6v7.6h3z" />
    </svg>
  ),
  X: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.9 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
    </svg>
  ),
};

/** Round icon links to FINVERRA's social accounts; the network's name is kept for screen readers. */
export function SocialLinks({ links, className }: { links: { label: string; href: string }[]; className?: string }) {
  return (
    <ul className={className ?? "flex gap-3"}>
      {links.map((s) => {
        const Icon = ICONS[s.label];
        return (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noreferrer" aria-label={`FINVERRA on ${s.label}`} title={s.label} className="grid size-11 place-items-center rounded-full bg-white text-brand shadow-sm ring-1 ring-brand/12 transition hover:-translate-y-0.5 hover:bg-brand hover:text-white">
              {Icon ? <Icon aria-hidden="true" className="size-5" /> : s.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
