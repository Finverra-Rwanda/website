// Which projects fit an investor's interests. An empty choice means "any".
export type Interests = { sectors: string[]; stages: string[] };

export function matchProjects<T extends { sector: string; stage: string }>(projects: T[], { sectors, stages }: Interests): T[] {
  return projects.filter((p) => (!sectors.length || sectors.includes(p.sector)) && (!stages.length || stages.includes(p.stage)));
}
