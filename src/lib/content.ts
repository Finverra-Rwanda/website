import { parseProjects, parseTeam, parseTestimonials, rows, type Project } from "./parse";

export type { Project, TeamPerson, Testimonial } from "./parse";

/** Where the existing sign-up / dashboard app lives. */
export const PLATFORM_URL = process.env.NEXT_PUBLIC_PLATFORM_URL || "https://finverra.co";
/** Empty (default) = local placeholder content and no API traffic at all. */
export const API_URL = process.env.NEXT_PUBLIC_FINVERRA_API_URL || "";

async function read(path: string): Promise<unknown> {
  if (!API_URL) return null;
  try {
    const res = await fetch(API_URL + path, { next: { revalidate: 300 } });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

const unsplash = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/services", label: "Service Components" },
  { href: "/invest-in", label: "Investment Opportunities" },
  { href: "/our-projects", label: "Our Products" },
  { href: "/kigali-smes-club", label: "Kigali SMEs Club" },
];

export const CONTACT = {
  phone: "+250 781 681 561",
  email: "info@finverra.rw",
  city: "Kigali, Rwanda",
  hours: "Monday – Friday, 09:00 – 17:00",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/finverra__rw/" },
    { label: "Facebook", href: "https://www.facebook.com/finverra__rw" },
    { label: "X", href: "https://x.com/finverra__rw" },
  ],
};

/** Figures published on the current finverra.co homepage. */
export const IMPACT = [
  { value: 120, label: "Active investors" },
  { value: 500, label: "Registered entrepreneurs" },
  { value: 85, label: "Active businesses supported" },
  { value: 60, label: "Ongoing business cases" },
];

export const SERVICES = [
  { slug: "inkingi", name: "INKINGI Facility", word: "Inkingi", meaning: "pillar" },
  { slug: "hamwe", name: "HAMWE Cooperation", word: "Hamwe", meaning: "together" },
] as const;

export const SERVICE_QUESTIONS = [
  "What is this service?",
  "Who can apply or benefit?",
  "What are the eligibility criteria?",
  "Which documents and information are required?",
  "When and how do I apply?",
  "How are applications evaluated?",
  "What happens after I submit?",
];

export const JOURNEY = [
  { title: "Entrepreneur registration", text: "Create an account and complete profile verification." },
  { title: "Project submission", text: "Send in your project information and documentation." },
  { title: "FINVERRA review and registration", text: "Evaluation, a registration number and authorization." },
  { title: "Project publication", text: "The approved project becomes available on the platform." },
  { title: "Investor matching and notification", text: "Relevant registered investors are notified." },
  { title: "Investor access and payment", text: "A free trial, then paid access to detailed project information." },
  { title: "Investment facilitation", text: "Entrepreneurs and interested investors begin investment discussions." },
];

export const ACCOUNTS = [
  {
    id: "entrepreneur",
    title: "Entrepreneur",
    tag: "Build & grow",
    summary: "Present your venture, get verified, and move toward funding support.",
    steps: [
      "Register and verify your profile with your identification documents",
      "Register your project and submit it to FINVERRA for review",
      "Receive your project registration document and unique ID within 24 hours",
      "Once authorized, publish your project and follow every update",
    ],
  },
  {
    id: "investor",
    title: "Investor",
    tag: "Invest with trust",
    summary: "Discover reviewed opportunities and manage your interest with clarity.",
    steps: [
      "Register as a person or a company and verify your identity",
      "Choose your preferred sectors and see matching projects",
      "Share the documents that verify your source of investment",
      "Start with a free trial, then pay online for detailed project information",
    ],
  },
];

export const PRODUCTS = [
  {
    name: "FINVERRA Digital Investment Platform",
    description: "Rwanda's digital investment platform for entrepreneurs, investors and finance teams.",
    purpose: "Apply, pay securely and collaborate in one place.",
    image: unsplash("photo-1460925895917-afdab827c52f"),
    link: `${PLATFORM_URL}/dashboard`,
  },
  {
    name: "CEO's Summit Forum",
    description:
      "Our annual forum, held every May, bringing together CEOs, business leaders, decision-makers and emerging entrepreneurs.",
    purpose: "Share experience, face operational challenges together and find practical solutions for growth.",
    image: unsplash("photo-1540575467063-178a50c2df87"),
    link: "",
  },
];

const sample = (n: number, sector: string, title: string, image: string): Project => ({
  id: `sample-${n}`,
  title,
  sector,
  summary: "Example card showing the layout. A reviewed project's short public description will appear here.",
  stage: "Stage",
  location: "District, Rwanda",
  image: unsplash(image, 700),
  reference: `SAMPLE-00${n}`,
  sample: true,
});

const SAMPLE_PROJECTS: Project[] = [
  sample(1, "Agriculture", "Sample agriculture project", "photo-1464226184884-fa280b87c399"),
  sample(2, "Energy", "Sample energy project", "photo-1509391366360-2e959784a276"),
  sample(3, "Technology", "Sample technology project", "photo-1581091226825-a6a2a5aee158"),
];

export async function getProjects(): Promise<Project[]> {
  const live = parseProjects(await read("/admin/projects"), API_URL);
  // Samples only in offline preview; a live site with no projects shows an empty state.
  return API_URL ? live : SAMPLE_PROJECTS;
}

export const getTeam = async () => parseTeam(await read("/admin/team"), API_URL);

export const getTestimonials = async () => parseTestimonials(await read("/admin/testimonials"));

export async function getAbout() {
  const [who, drives] = await Promise.all([read("/admin/whoweare"), read("/admin/what_drives")]);
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const driver = (word: string) =>
    str(rows(drives, "what_drives").find((r) => str(r.title).toLowerCase().includes(word))?.description);
  const first = rows(who, "whoweare")[0];
  return {
    background: [str(first?.first_paragraph), str(first?.second_paragraph)].filter(Boolean),
    vision: driver("vision"),
    mission: driver("mission"),
  };
}

/** Kigali photography from Unsplash, previewed before use. */
export const PHOTOS = {
  skyline: unsplash("photo-1687986261123-b17f08f2796c", 1400),
  aerial: unsplash("photo-1721402495451-41724ae641a4", 1400),
  sunrise: unsplash("photo-1511283878565-0833bf39de9d", 1200),
  dusk: unsplash("photo-1511284281977-10b7b4377cfc", 1200),
};
/** Cropped to the proportions of the Africa mark, for the 3D hero. */
export const HERO_PHOTO = `${unsplash("photo-1687986261123-b17f08f2796c", 1100)}&h=1200&crop=focalpoint&fp-x=0.36&fp-y=0.5&bri=7&sat=14`;
