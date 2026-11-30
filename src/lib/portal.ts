// Wording for the account screens, taken from the current platform (typos fixed) and the requirements document.
import { ACCOUNTS } from "./content";

export const ROLES = {
  entrepreneur: {
    name: "Entrepreneur",
    choose: "Build your profile, submit your application, and pay service fees to unlock finance review.",
    headline: ["Where startups", "meet capital."],
    intro: "Manage your business profile, submissions and funding journey in one place.",
    prepare: "Have ready: your national ID or passport, an active email, your current address and phone number. A passport photo with a copy of your ID is optional.",
    welcome: "Sign in to manage your venture profile and fundraising pipeline.",
    joinLine: "Set up your startup identity and funding focus in one place.",
    steps: ["Create an account", "Submit your investment profile", "Approval and payment"],
    home: "/portal/dashboard",
    image: ACCOUNTS[0].image,
  },
  investor: {
    name: "Investor",
    choose: "Complete your investor application, pay the fee, and access projects in your dashboard.",
    headline: ["Where capital", "meets projects."],
    intro: "Manage your investor profile, your interests and the projects you follow.",
    prepare: "Have ready: your identification, an active email and phone number, and documents showing the source of your investment funds.",
    welcome: "Sign in to follow reviewed projects and manage your interests.",
    joinLine: "Register as a person or as a company.",
    steps: ["Create an account", "Submit your investor application", "Approval and payment"],
    home: "/portal/investor",
    image: ACCOUNTS[1].image,
  },
} as const;

export type Role = keyof typeof ROLES;
export const isRole = (value: string): value is Role => Object.hasOwn(ROLES, value);

export type NavLink = { href: string; label: string };
export type NavEntry = NavLink | { label: string; items: NavLink[] };

const E = "/portal/dashboard";
const I = "/portal/investor";
const S = "/portal/staff";

/** The three dashboards. The people are made up for the preview. */
export const DASHBOARDS = {
  entrepreneur: {
    home: E,
    user: { first: "Jane", name: "Jane Doe", initials: "JD", email: "jane.doe@example.com" },
    nav: [
      { label: "Application", items: [{ href: `${E}/apply`, label: "Register a project" }, { href: `${E}/status`, label: "Application status" }] },
      { href: `${E}/notifications`, label: "Notifications" },
      { href: `${E}/certificate`, label: "Certificate" },
      { href: `${E}/messages`, label: "Communicate" },
      { href: `${E}/appointments`, label: "Book appointment" },
    ] as NavEntry[],
    account: [{ href: `${E}/profile`, label: "My profile" }, { href: `${E}/password`, label: "Change password" }],
  },
  investor: {
    home: I,
    user: { first: "John", name: "John Doe", initials: "JD", email: "john.doe@example.com" },
    nav: [
      { label: "Projects", items: [{ href: `${I}/projects`, label: "Matched projects" }, { href: `${I}/interests`, label: "My interests" }] },
      { label: "Access", items: [{ href: `${I}/access`, label: "Access levels" }, { href: `${I}/payments`, label: "Payments and receipts" }] },
      { href: `${I}/notifications`, label: "Notifications" },
      { href: `${I}/messages`, label: "Communicate" },
      { href: `${I}/appointments`, label: "Book appointment" },
    ] as NavEntry[],
    account: [{ href: `${I}/profile`, label: "Verification" }, { href: `${I}/password`, label: "Change password" }],
  },
  staff: {
    home: S,
    user: { first: "Staff", name: "Staff Member", initials: "SM", email: "staff@example.com" },
    nav: [
      { href: `${S}/reviews`, label: "Reviews" },
      { href: `${S}/users`, label: "Users" },
      { href: `${S}/payments`, label: "Payments" },
      { href: `${S}/rules`, label: "Rules" },
      { href: `${S}/reports`, label: "Reports" },
    ] as NavEntry[],
    account: [{ href: `${S}/password`, label: "Change password" }],
  },
};
export type Dashboard = keyof typeof DASHBOARDS;

/** Carries a few things from one preview screen to the next. Memory only: gone on reload, never in the address bar. */
export const previewSession = {
  email: "",
  verified: false,
  interests: { sectors: [] as string[], stages: [] as string[] },
  decisions: {} as Record<string, string>,
};

export const PROFILE_ITEMS = [
  { title: "Profile photo", hint: "A clear, front-facing picture" },
  { title: "Date of birth and gender", hint: "As on your ID" },
  { title: "Nationality", hint: "As on your ID" },
  { title: "Full Rwanda address", hint: "Province, district, sector, cell and village" },
  { title: "ID type and number", hint: "National ID or passport" },
];
