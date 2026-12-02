// Pure parsers for API responses. Anything not copied here never reaches the page.

export type Project = {
  id: string;
  title: string;
  summary: string;
  sector: string;
  stage: string;
  location: string;
  image: string;
  reference: string;
  /** A project logo, shown whole on white instead of cropped like a photo. */
  logo?: string;
};

export type TeamPerson = {
  id: string;
  name: string;
  position: string;
  category: string;
  image: string;
  email: string;
  phone: string;
  order: number;
};

export type Testimonial = { id: string; name: string; role: string; text: string };

type Row = Record<string, unknown>;

export function rows(data: unknown, key: string): Row[] {
  const list = Array.isArray(data) ? data : (data as Row | null)?.[key];
  return Array.isArray(list) ? list.filter((r): r is Row => typeof r === "object" && r !== null) : [];
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function assetUrl(src: string, base: string) {
  if (/^https?:\/\//i.test(src)) return src;
  return src.startsWith("/uploads/") ? base + src : "";
}

/** PUBLIC tier only. Funding, ROI and owner details are investor-access data and are dropped on purpose. */
export function parseProjects(data: unknown, base: string): Project[] {
  return rows(data, "projects")
    .map((r) => ({
      id: String(r.id ?? ""),
      title: text(r.title),
      summary: text(r.description),
      sector: text(r.category) || "Other",
      stage: text(r.business_stage),
      location: text(r.location),
      image: assetUrl(text(r.image), base),
      reference: text(r.registration_number),
    }))
    .filter((p) => p.id && p.title && p.summary)
    .sort((a, b) => Number(b.id) - Number(a.id));
}

export function parseTeam(data: unknown, base: string): TeamPerson[] {
  return rows(data, "team")
    .map((r, i) => ({
      id: String(r.id ?? i),
      name: text(r.name),
      position: text(r.position),
      category: text(r.team_category).toLowerCase(),
      image: assetUrl(text(r.image), base),
      email: text(r.email),
      phone: text(r.phone),
      order: Number(r.sort_order) > 0 ? Number(r.sort_order) : i + 1,
    }))
    .filter((p) => p.name && p.position)
    .sort((a, b) => a.order - b.order);
}

export function parseTestimonials(data: unknown): Testimonial[] {
  return rows(data, "testimonials")
    .map((r, i) => ({
      id: String(r.id ?? i),
      name: text(r.name),
      role: [text(r.position), text(r.company)].filter(Boolean).join(", "),
      text: text(r.testimony),
    }))
    .filter((t) => t.name && t.text);
}
