export interface Episode {
  id: string;
  title: string;
  duration: string;
  publishedAt: string;
  description: string;
  plays: number;
}

export interface Podcast {
  id: string;
  title: string;
  host: string;
  category: string;
  description: string;
  color: string;
  accent: string;
  episodes: Episode[];
  subscribers: number;
  totalEpisodes: number;
}

export const CATEGORIES = [
  "All", "Technology", "Culture", "Business", "Science", "Politics", "Arts", "Health",
];

export const PODCASTS: Podcast[] = [
  {
    id: "1",
    title: "The Examined Life",
    host: "Dr. Sarah Okonkwo",
    category: "Culture",
    description: "Deep conversations about philosophy, identity, and what it means to live well in the modern age.",
    color: "#E8533A",
    accent: "#FAF8F4",
    subscribers: 84200,
    totalEpisodes: 142,
    episodes: [
      { id: "e1", title: "On Solitude and the Modern Mind", duration: "58:32", publishedAt: "Apr 5, 2026", description: "Exploring how solitude shapes cognition and creativity.", plays: 12400 },
      { id: "e2", title: "The Ethics of Artificial Companions", duration: "1:02:17", publishedAt: "Mar 29, 2026", description: "What do our relationships with AI say about loneliness?", plays: 18900 },
      { id: "e3", title: "Memory, Identity, and Who We Become", duration: "49:44", publishedAt: "Mar 22, 2026", description: "A conversation with cognitive scientist Prof. James Liu.", plays: 9800 },
    ],
  },
  {
    id: "2",
    title: "Frontier Signal",
    host: "Marcus Webb",
    category: "Technology",
    description: "Weekly dispatches from the edges of science and technology—where the future is already happening.",
    color: "#4A7FB5",
    accent: "#FAF8F4",
    subscribers: 210500,
    totalEpisodes: 88,
    episodes: [
      { id: "e4", title: "Neural Interfaces Are Here", duration: "44:10", publishedAt: "Apr 6, 2026", description: "A look at the companies building brain-computer interfaces.", plays: 34200 },
      { id: "e5", title: "The Quiet Energy Revolution", duration: "51:28", publishedAt: "Mar 30, 2026", description: "How perovskite solar is reshaping the grid.", plays: 22100 },
      { id: "e6", title: "Synthetic Biology's Tipping Point", duration: "1:08:05", publishedAt: "Mar 23, 2026", description: "From lab-grown meat to living sensors.", plays: 29700 },
    ],
  },
  {
    id: "3",
    title: "Money in Plain English",
    host: "Aiko Tanaka",
    category: "Business",
    description: "Personal finance and economics decoded—without the jargon, without the condescension.",
    color: "#D4A843",
    accent: "#0D0D0D",
    subscribers: 156800,
    totalEpisodes: 203,
    episodes: [
      { id: "e7", title: "The 2026 Housing Market Explained", duration: "38:55", publishedAt: "Apr 4, 2026", description: "What's actually happening with prices and rates.", plays: 41500 },
      { id: "e8", title: "Should You Trust Your Bank?", duration: "42:20", publishedAt: "Mar 28, 2026", description: "A frank conversation about financial institutions.", plays: 28300 },
      { id: "e9", title: "Index Funds vs. Everything Else", duration: "35:47", publishedAt: "Mar 21, 2026", description: "The data-driven case for boring investing.", plays: 55100 },
    ],
  },
  {
    id: "4",
    title: "Body Clock",
    host: "Dr. Priya Nair",
    category: "Health",
    description: "The science of sleep, metabolism, and longevity—translated for real life.",
    color: "#6B8C6E",
    accent: "#FAF8F4",
    subscribers: 93400,
    totalEpisodes: 77,
    episodes: [
      { id: "e10", title: "Why You Wake at 3am", duration: "41:33", publishedAt: "Apr 3, 2026", description: "The cortisol-sleep connection and how to fix it.", plays: 67800 },
      { id: "e11", title: "Fasting: What the Research Actually Says", duration: "55:19", publishedAt: "Mar 26, 2026", description: "Separating evidence from hype.", plays: 44200 },
      { id: "e12", title: "The Gut-Brain Axis", duration: "1:03:41", publishedAt: "Mar 19, 2026", description: "How your microbiome shapes your mood.", plays: 38900 },
    ],
  },
  {
    id: "5",
    title: "Unscripted",
    host: "Leo & Dani",
    category: "Arts",
    description: "Two film critics watch one movie a week and refuse to agree on anything.",
    color: "#0D0D0D",
    accent: "#FAF8F4",
    subscribers: 71200,
    totalEpisodes: 310,
    episodes: [
      { id: "e13", title: "Watching 'Dune: Messiah' (2026)", duration: "1:22:04", publishedAt: "Apr 7, 2026", description: "The most anticipated sequel of the decade.", plays: 91300 },
      { id: "e14", title: "Is Cinema Dead? (Again?)", duration: "1:15:30", publishedAt: "Mar 31, 2026", description: "Streaming, theaters, and the future of film.", plays: 52100 },
      { id: "e15", title: "Stanley Kubrick Retrospective", duration: "1:44:12", publishedAt: "Mar 24, 2026", description: "A complete rewatch of the Kubrick filmography.", plays: 38400 },
    ],
  },
  {
    id: "6",
    title: "Ground Truth",
    host: "Yusuf Al-Rashid",
    category: "Politics",
    description: "Rigorous political journalism without the partisan noise. Facts first, always.",
    color: "#C8D4DC",
    accent: "#0D0D0D",
    subscribers: 128900,
    totalEpisodes: 167,
    episodes: [
      { id: "e16", title: "The New Climate Diplomacy", duration: "47:22", publishedAt: "Apr 6, 2026", description: "How the 2025 accords are playing out.", plays: 29800 },
      { id: "e17", title: "Democracy's Data Problem", duration: "53:14", publishedAt: "Mar 30, 2026", description: "How information ecosystems shape elections.", plays: 34500 },
      { id: "e18", title: "Inside the UN Reform Push", duration: "59:07", publishedAt: "Mar 23, 2026", description: "Who wants change, and who's blocking it.", plays: 21700 },
    ],
  },
];

export const TRENDING = PODCASTS.slice(0, 3);
export const FEATURED = PODCASTS[1];
