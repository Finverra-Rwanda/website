import type { TeamPerson } from "@/lib/content";
import { LanyardTeam, type LanyardMember } from "./ui/lanyard-team";

/** Every badge in FINVERRA deep teal, like the first card. */
const ACCENT = "#023341";

type Props = { id: string; title: string; description: string; people: TeamPerson[]; placeholder: string; count: number };

export function TeamSection({ id, title, description, people, placeholder, count }: Props) {
  // Real people only. Until they are supplied, the badges are obviously blank (no stock faces posing as staff).
  const members: LanyardMember[] = people.length
    ? people.map((p) => ({
        id: `${id}-${p.id}`,
        name: p.name,
        role: p.position,
        avatar: p.image || undefined,
        bio: `${p.position}, FINVERRA Rwanda Ltd.`,
        links: [
          ...(p.email ? [{ label: "Email", href: `mailto:${p.email}` }] : []),
          ...(p.phone ? [{ label: "Call", href: `tel:${p.phone.replace(/\s+/g, "")}` }] : []),
        ],
      }))
    : Array.from({ length: count }, (_, i) => ({
        id: `${id}-${i}`,
        name: `${placeholder} ${i + 1}`,
        role: "Name and title coming soon",
        bio: "This badge will show the person's photo, name, title and contact details.",
        badgeNumber: `00${i + 1}`,
      }));
  return (
    <LanyardTeam
      id={id}
      className="scroll-mt-20 pb-6"
      breeze={false}
      entrance={false}
      members={members.map((m) => ({ ...m, accent: ACCENT }))}
      event="FINVERRA"
      eyebrow={people.length ? "Management structure" : "Management structure · names to be added"}
      title={title}
      description={`${description} Select a badge to read more.`}
    />
  );
}
