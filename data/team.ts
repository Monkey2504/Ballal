export interface TeamMember {
  name: string;
  bio: string;
  img: string;
  accent: string;
  honorary?: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Thierno I. T. Diallo", bio: "Président",                 img: "https://i.imgur.com/T2LT1pB.png", accent: "var(--crimson)" },
  { name: "Bah Ibrahim",          bio: "Trésorier",                 img: "https://i.imgur.com/l3UdDov.png", accent: "var(--gold)"    },
  { name: "François Halleux",     bio: "Secrétaire",                img: "https://i.imgur.com/1qqkroP.png", accent: "var(--emerald)" },
  { name: "Kadiatou Sow",         bio: "Administratrice honoraire", img: "https://i.imgur.com/THTzMBW.png", accent: "var(--ink)", honorary: true },
  { name: "Cissé Abdoulaye",      bio: "Administrateur honoraire",  img: "https://i.imgur.com/7FduSwY.png", accent: "var(--ink)", honorary: true },
];
