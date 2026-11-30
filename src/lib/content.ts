import { parseProjects, parseTeam, parseTestimonials, rows, type Project } from "./parse";

export type { Project, TeamPerson, Testimonial } from "./parse";

/** Where the existing sign-up / dashboard app lives. */
export const PLATFORM_URL = process.env.NEXT_PUBLIC_PLATFORM_URL || "https://finverra.co";
/**
 * The new account screens (/portal) are a design preview: they are not connected to any backend.
 * Build with NEXT_PUBLIC_PORTAL_PREVIEW=off to send every sign-up and sign-in to the current platform.
 */
export const PORTAL_PREVIEW = process.env.NEXT_PUBLIC_PORTAL_PREVIEW !== "off";
export const accountUrl = (role: string, page: "signup" | "login") =>
  PORTAL_PREVIEW ? `/portal/${role}/${page}` : `${PLATFORM_URL}/dashboard/${role}/${page}`;
export const SIGN_IN_URL = PORTAL_PREVIEW ? "/portal" : `${PLATFORM_URL}/dashboard`;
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
  { slug: "inkingi", name: "INKINGI Facility", word: "Inkingi", meaning: "pillar", image: unsplash("photo-1687986261123-b17f08f2796c", 1100) },
  { slug: "hamwe", name: "HAMWE Cooperation", word: "Hamwe", meaning: "together", image: unsplash("photo-1721402495451-41724ae641a4", 1100) },
] as const;

export const SERVICE_QUESTIONS = [
  "What the service is",
  "Who can apply or benefit",
  "Eligibility criteria",
  "Required documents",
  "When and how to apply",
  "How applications are evaluated",
  "What happens after you submit",
];

/** The facilitation process from the requirements document. */
export const JOURNEY = [
  { title: "Registration", text: "The entrepreneur creates an account and completes profile verification." },
  { title: "Project submission", text: "Project information and documentation are sent in." },
  { title: "Review", text: "FINVERRA evaluates, issues a registration number and authorizes." },
  { title: "Publication", text: "The approved project becomes available on the platform." },
  { title: "Matching", text: "Relevant registered investors are notified." },
  { title: "Investor access", text: "A free trial, then paid access to detailed project information." },
  { title: "Facilitation", text: "Both sides move into investment discussions." },
];

export const ACCOUNTS = [
  {
    id: "entrepreneur",
    title: "Entrepreneur",
    tag: "Build & grow",
    summary: "Present your venture, get verified, and move toward funding support.",
    image: unsplash("photo-1758876202877-30b2c505ad9d", 1100),
    steps: [
      { title: "Create your account", text: "Add your personal and contact details, upload identification documents and complete profile verification." },
      { title: "Register your project", text: "Fill in the project registration form and submit it to FINVERRA for review." },
      { title: "Receive your registration document", text: "Within 24 hours: your details, your project information and a unique Project Identification Number." },
      { title: "Publish with approval", text: "Once authorized, add photos and a description, then submit them for publication approval." },
      { title: "Stay informed", text: "Get notified when your application is received, approved or declined, needs more information, or goes live." },
    ],
    tools: [
      "Showcase your business and keep your profile ready for review",
      "Register projects and share investment-ready details with FINVERRA",
      "Track applications, fees and verification progress in one place",
      "Book appointments and chat with the FINVERRA team",
    ],
  },
  {
    id: "investor",
    title: "Investor",
    tag: "Invest with trust",
    summary: "Discover reviewed opportunities and manage your interest with clarity.",
    image: unsplash("photo-1758519290803-f2b25952a5d7", 1100),
    steps: [
      { title: "Create your account", text: "Register as a person or a company, submit identification and complete verification." },
      { title: "Share your interests", text: "Choose sectors and areas of interest. Matching projects are shown to you automatically." },
      { title: "Verify your source of investment", text: "A limited number of documents confirm your identity and where your funds come from." },
      { title: "Start your free trial", text: "See selected project information free for 3 to 6 days." },
      { title: "Unlock full details", text: "Pay online through XENTI-PAY. Access activates after payment, with receipts and transaction history." },
    ],
    tools: [
      "Set preferences so project matches stay relevant",
      "Browse projects by sector and growth stage",
      "Express interest, review documents and follow your applications",
      "Receive notifications, chat and book appointments",
    ],
  },
];

/** Published today on finverra.co under Partnerships. */
export const PRINCIPLES = [
  {
    title: "Strategic partnerships",
    lead: "Building long-term relationships that drive shared growth in Rwanda’s investment ecosystem.",
    body: [
      "Strategic partnerships are central to how FINVERRA creates durable value for entrepreneurs and investors. We focus on alliances where each side contributes clear strengths: founders bring innovation and market understanding, while partners bring networks, capital, and execution support.",
      "Our partnership approach starts with alignment. We evaluate whether goals, timelines, and risk appetite fit before engagement. This reduces friction later and increases the likelihood of measurable outcomes for both founders and funding partners.",
      "By combining transparent governance, regular progress tracking, and practical business advisory, FINVERRA helps partnerships move from introductions to real implementation.",
    ],
  },
  {
    title: "Collaborative innovation",
    lead: "How multidisciplinary teams co-create practical solutions for real business challenges.",
    body: [
      "Innovation becomes meaningful when it is collaborative. At FINVERRA, founders, advisors, and financial partners work together to turn good ideas into bankable opportunities supported by realistic operating plans.",
      "We facilitate structured collaboration through workshops, planning sessions, and feedback loops that keep teams focused on customer needs and financial sustainability.",
      "When collaboration is intentional, innovation becomes a repeatable capability that improves product quality, strengthens investor confidence, and creates momentum for long-term growth.",
    ],
  },
  {
    title: "Expert leadership",
    lead: "Guiding businesses through growth stages with disciplined strategy and execution.",
    body: [
      "Strong leadership is often the difference between stalled ideas and scalable businesses. FINVERRA supports founders with experienced guidance in strategic planning, investment preparation, and operational decision-making.",
      "We help teams prioritize what matters most, define measurable milestones, and build accountability structures that keep growth on track.",
      "With consistent advisory support, businesses can navigate complexity with confidence, enabling smarter financing decisions and stronger long-term performance.",
    ],
  },
];

export const MEETING_TYPES = [
  { name: "Business Consultation", text: "One-on-one expert session for your specific challenges" },
  { name: "Investment Discussion", text: "Funding opportunities tailored to your stage" },
  { name: "Project Evaluation", text: "In-depth review of your business plan and proposals" },
  { name: "Partnership Meeting", text: "Strategic collaborations and ecosystem opportunities" },
];

export const FAQ = [
  { q: "Who can create an account?", a: "There are two account types: entrepreneurs with a project, and investors, who can register as a person or a company." },
  { q: "What do I need to register?", a: "Your personal or company information, contact details and identification documents for profile verification. Investors also share documents showing the source of their investment funds." },
  { q: "What do I get after registering a project?", a: "Within 24 hours you receive a FINVERRA Project Registration document with your details, your project information and a unique Project Identification Number." },
  { q: "Can I publish my project straight away?", a: "Publication needs FINVERRA authorization. Every submission is checked against standards for photos, required information and content quality before it goes live." },
  { q: "How will I follow my application?", a: "You are notified when it is received, approved or declined, when more information is needed, and when your project is approved and published." },
  { q: "Is investor access free?", a: "Public information is open to everyone. Verified investors start with a 3 to 6 day free trial of selected information; detailed information needs payment." },
  { q: "How do investors pay?", a: "Online through XENTI-PAY, with payment confirmation, automatic access activation, receipts and a transaction history." },
  { q: "Can I talk to someone first?", a: "Yes. Book an onsite, virtual or phone meeting, Monday to Friday between 09:00 and 17:00." },
];

export const PRODUCTS = [
  {
    name: "FINVERRA Digital Investment Platform",
    description: "Rwanda’s digital investment platform: apply, pay securely, and collaborate with finance teams and investors in one place.",
    points: ["Separate entrepreneur and investor accounts", "Application and verification tracking", "Notifications, chat and appointment booking"],
    image: unsplash("photo-1460925895917-afdab827c52f", 1200),
    link: `${PLATFORM_URL}/dashboard`,
    action: "Visit platform",
  },
  {
    name: "CEO’s Summit Forum",
    description: "A platform that brings together CEOs, business leaders, key decision-makers and emerging entrepreneurs to share experiences and support one another on the way to excellence.",
    points: ["Held every May", "Daily operational challenges, named openly", "Practical, collaborative solutions for long-term growth"],
    image: unsplash("photo-1540575467063-178a50c2df87", 1200),
    link: "/#book",
    action: "Ask about the next summit",
  },
];

/**
 * The catalogue on finverra.co, from page text supplied on 2026-11-30 (typos fixed; Excella's text was cut off mid-sentence).
 * Funding needed and expected ROI are left out: they are investor-access details. No photos were supplied.
 */
const listed = (id: string, title: string, sector: string, stage: string, location: string, summary: string): Project =>
  ({ id, title, sector, stage, location, summary, image: "", reference: "" });

const LISTED_PROJECTS: Project[] = [
  listed("excella-hospital", "Excella Hospital Rwanda", "Medical Health", "Prototype", "Kigali, Rwanda", "This project involves the construction of a modern private hospital with a capacity of 250 beds."),
  listed("l-mush", "L MUSH", "Agri-Business", "Startup", "Kigali, Rwanda", "Focused on the production of high-quality oyster mushrooms using controlled indoor farming methods."),
  listed("elepa-system", "Elepa System", "Electronic", "Prototype", "Kigali City, Rwanda", "An electronic access system for parking and house entrances."),
  listed("edaa-rwanda", "Edaa Rwanda", "Education", "Prototype", "Across Rwanda", "An innovative education and talent development zone for young people."),
];

export async function getProjects(): Promise<Project[]> {
  const live = parseProjects(await read("/admin/projects"), API_URL);
  // The listed catalogue only while the API is off; a live site with no projects shows an empty state.
  return API_URL ? live : LISTED_PROJECTS;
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

/** Unsplash photography, previewed before use. The people are stock models, not FINVERRA staff. */
export const PHOTOS = {
  skyline: unsplash("photo-1687986261123-b17f08f2796c", 1200),
  aerial: unsplash("photo-1721402495451-41724ae641a4", 1200),
  sunrise: unsplash("photo-1511283878565-0833bf39de9d", 1200),
  review: unsplash("photo-1758876202877-30b2c505ad9d", 1200),
  meeting: unsplash("photo-1758519288969-4806f015852d", 1200),
  founder: unsplash("photo-1758519290803-f2b25952a5d7", 1200),
};
