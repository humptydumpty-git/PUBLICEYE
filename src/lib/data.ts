import { Article, Category, CategorySlug } from "./types";

export const SITE = {
  name: "The Public Eye Media",
  domain: "thepubliceyemedia.com",
  tagline: "Watching What Matters",
  taglineAlt: "The Public's Eye on Ghana",
  email: "newsroom@thepubliceyemedia.com",
  phone: "+233 30 000 0000",
  address: "Accra, Ghana",
  // Secret admin path — change freely (never /admin or /wp-admin)
  adminPath: "/pe-secure-desk",
};

export const CATEGORIES: Category[] = [
  {
    slug: "ghana",
    name: "Ghana",
    description:
      "The stories shaping the nation — from Accra to the regions. Development, society, and the everyday lives of Ghanaians.",
    gradient: "from-red-600 via-rose-600 to-orange-500",
  },
  {
    slug: "politics",
    name: "Politics",
    description:
      "Power, policy and accountability. Coverage of government, parliament, elections and the people who decide Ghana's future.",
    gradient: "from-slate-800 via-slate-700 to-red-700",
  },
  {
    slug: "business",
    name: "Business",
    description:
      "Markets, money and enterprise. The economy, cedi, SMEs, fintech and the deals moving Ghana forward.",
    gradient: "from-emerald-700 via-teal-600 to-emerald-500",
  },
  {
    slug: "sports",
    name: "Sports",
    description:
      "Football, athletics and beyond. Black Stars, local leagues, and Ghana's champions on the pitch and the track.",
    gradient: "from-amber-600 via-yellow-500 to-lime-500",
  },
  {
    slug: "entertainment",
    name: "Entertainment",
    description:
      "Music, film, culture and celebrity. Ghana's creative industry and the stars lighting up screens and stages.",
    gradient: "from-fuchsia-600 via-purple-600 to-indigo-500",
  },
  {
    slug: "opinion",
    name: "Opinion",
    description:
      "Analysis and perspective. Voices on the issues that matter — bold, direct and made for debate.",
    gradient: "from-zinc-700 via-zinc-600 to-red-600",
  },
  {
    slug: "world",
    name: "World",
    description:
      "Ghana in the world and the world in Ghana. International news with a clearly Ghanaian lens.",
    gradient: "from-sky-700 via-blue-600 to-cyan-500",
  },
];

export function getCategory(slug: CategorySlug): Category {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}

export const ARTICLES: Article[] = [
  {
    id: "a1",
    slug: "accra-clean-transport-plan-2027",
    title: "Accra unveils ambitious clean-transport plan for 2027",
    excerpt:
      "The Greater Accra Metropolitan Assembly has announced a phased rollout of electric buses and dedicated cycle lanes aimed at cutting congestion and emissions.",
    body: [
      { type: "p", text: "Accra — The Greater Accra Metropolitan Assembly (GAMA) on Monday unveiled a sweeping transport blueprint that officials say could transform how residents move around the capital within three years." },
      { type: "p", text: "The plan centres on a fleet of 500 electric buses, a network of protected cycle lanes in the city centre, and cashless fare collection integrated with existing mobile-money platforms." },
      { type: "h2", text: "What changes first" },
      { type: "p", text: "Phase one, beginning early next year, will prioritise the Airport–Circle–Tema Station corridor, one of the busiest routes in the country. Officials estimate the electric buses will remove more than 1,200 informal minibuses from the roads over time." },
      { type: "quote", text: "We are not just buying buses. We are rebuilding how a modern African city moves its people." },
      { type: "p", text: "Transport analysts welcomed the ambition but cautioned that reliability of electricity supply and maintenance capacity will determine whether the rollout meets its targets." },
      { type: "list", items: [
        "500 electric buses by the end of 2027",
        "120 km of protected cycle lanes in the core city",
        "Unified cashless ticketing via mobile money",
        "Priority bus lanes on three major corridors",
      ]},
      { type: "p", text: "The assembly said a public consultation will open next month, with town halls scheduled across all 29 metropolitan, municipal and district assemblies in the region." },
    ],
    category: "ghana",
    author: "Ama Serwaa",
    date: "2026-12-14",
    readMinutes: 4,
    imageSeed: "accra-bus",
    featured: true,
    breaking: true,
    likes: 342,
    comments: [
      { id: "c1", author: "Kofi A.", text: "About time. The trotro congestion is unbearable.", date: "2026-12-14", approved: true },
      { id: "c2", author: "Nana Y.", text: "Hope they maintain the buses this time.", date: "2026-12-14", approved: true },
    ],
  },
  {
    id: "a2",
    slug: "parliament-passes-2027-budget",
    title: "Parliament passes 2027 budget after marathon debate",
    excerpt:
      "Lawmakers approved the flagship spending plan in the early hours, with the opposition securing concessions on a planned fuel levy.",
    body: [
      { type: "p", text: "Parliament passed the government's 2027 budget statement in a sitting that stretched past midnight, capping weeks of tense negotiation between the majority and minority sides." },
      { type: "p", text: "The final package totals GH₵ 250 billion, with increased allocations to education, health and road infrastructure. A planned fuel levy was scaled back after stiff opposition resistance." },
      { type: "h2", text: "Key takeaways" },
      { type: "list", items: [
        "Education budget raised by 14% year-on-year",
        "Fuel levy reduced from 2% to 1% pending review",
        "New tax incentive for registered small businesses",
        "Independent audit of flagship infrastructure projects",
      ]},
      { type: "p", text: "The Finance Minister described the outcome as 'a budget for delivery', while the minority spokesman warned that the numbers depended on optimistic revenue assumptions." },
      { type: "quote", text: "We have delivered a budget that protects the vulnerable while keeping the economy on track." },
    ],
    category: "politics",
    author: "Kwame Osei",
    date: "2026-12-13",
    readMinutes: 5,
    imageSeed: "parliament",
    featured: true,
    likes: 287,
    comments: [
      { id: "c3", author: "Abena M.", text: "The fuel levy reduction is a win for drivers.", date: "2026-12-13", approved: true },
    ],
  },
  {
    id: "a3",
    slug: "cedi-steadies-against-dollar",
    title: "Cedi steadies against the dollar as reserves climb",
    excerpt:
      "The local currency posted its strongest month in two years as the central bank reported a healthy build-up in gross international reserves.",
    body: [
      { type: "p", text: "The Ghana cedi strengthened against the US dollar this week, trading near its best level in two years after the central bank reported a notable rise in gross international reserves." },
      { type: "p", text: "Economists attributed the stability to stronger export receipts, disciplined monetary policy and a slowdown in import demand." },
      { type: "h2", text: "What it means for households" },
      { type: "p", text: "A steadier cedi eases the cost of imported goods and fuel, offering relief to households even as inflation remains a concern for the central bank." },
      { type: "quote", text: "Reserve buffers give us the room to defend the currency without panic." },
      { type: "p", text: "The bank reiterated that it would intervene only to smooth volatility, not to fix an artificial rate." },
    ],
    category: "business",
    author: "Yaa Boateng",
    date: "2026-12-12",
    readMinutes: 3,
    imageSeed: "cedi",
    featured: false,
    likes: 198,
    comments: [],
  },
  {
    id: "a4",
    slug: "black-stars-friendly-win",
    title: "Black Stars dominate in emphatic friendly victory",
    excerpt:
      "A youthful Ghana side ran out 3–0 winners in a commanding performance that boosted confidence ahead of the continental qualifiers.",
    body: [
      { type: "p", text: "The Black Stars delivered a statement performance on Saturday, dismantling their opponents 3–0 in a friendly that showcased a new generation of attacking talent." },
      { type: "p", text: "Two goals in the opening 25 minutes settled any nerves, and the team's high press kept the visitors pinned in their own half for long stretches." },
      { type: "h2", text: "Standout performers" },
      { type: "list", items: [
        "A 19-year-old winger with two assists on his debut",
        "A commanding performance from the central defence",
        "A penalty save that preserved the clean sheet",
      ]},
      { type: "quote", text: "This is the energy we need going into the qualifiers." },
      { type: "p", text: "The coach praised the squad's discipline but warned against reading too much into a single friendly." },
    ],
    category: "sports",
    author: "Kwesi Mensah",
    date: "2026-12-11",
    readMinutes: 3,
    imageSeed: "blackstars",
    featured: false,
    likes: 521,
    comments: [
      { id: "c4", author: "Linda O.", text: "That young winger is special!", date: "2026-12-11", approved: true },
      { id: "c5", author: "Tanko", text: "Best we've looked in years.", date: "2026-12-11", approved: true },
    ],
  },
  {
    id: "a5",
    slug: "ghanaian-film-wins-continental-award",
    title: "Ghanaian film sweeps top honours at continental awards",
    excerpt:
      "A Accra-shot drama took Best Picture and Best Director, marking a breakthrough for the local film industry on the continental stage.",
    body: [
      { type: "p", text: "A Ghanaian drama shot entirely in and around Accra has swept the continent's top film honours, winning Best Picture and Best Director in a ceremony watched across Africa." },
      { type: "p", text: "The film, a quiet family story set against the backdrop of a changing city, was praised for its cinematography and restrained, powerful performances." },
      { type: "h2", text: "A moment for the industry" },
      { type: "p", text: "Producers say the win opens doors for international distribution and could attract fresh investment into Ghana's creative sector." },
      { type: "quote", text: "We told a Ghanaian story and the world listened." },
    ],
    category: "entertainment",
    author: "Esi Owusu",
    date: "2026-12-10",
    readMinutes: 3,
    imageSeed: "film",
    featured: false,
    likes: 412,
    comments: [
      { id: "c6", author: "Maya", text: "So proud! Finally our stories on the big stage.", date: "2026-12-10", approved: true },
    ],
  },
  {
    id: "a6",
    slug: "opinion-the-cost-of-silence",
    title: "Opinion: The cost of silence in a democracy",
    excerpt:
      "When institutions go quiet, the public eye is the only check left. A reflection on accountability and the duty to ask hard questions.",
    body: [
      { type: "p", text: "Democracy is not a ceremony we perform every four years. It is a daily practice, and its most underrated habit is the simple act of asking why." },
      { type: "p", text: "Too often, citizens retreat into cynicism, convinced that nothing changes. But silence is not neutrality — it is a choice that protects the comfortable and burdens the vulnerable." },
      { type: "h2", text: "The public eye as a civic tool" },
      { type: "p", text: "A free press and an engaged public are not luxuries. They are the machinery of accountability, and like any machinery they rust when unused." },
      { type: "quote", text: "See it. Know it. Share it. That is how a republic stays honest." },
      { type: "p", text: "The next time a contract is signed in the dark or a promise quietly expires, the question is not whether someone should ask. It is whether we will." },
    ],
    category: "opinion",
    author: "Editorial Board",
    date: "2026-12-09",
    readMinutes: 4,
    imageSeed: "opinion",
    featured: false,
    likes: 263,
    comments: [
      { id: "c7", author: "Joe", text: "This should be required reading.", date: "2026-12-09", approved: true },
    ],
  },
  {
    id: "a7",
    slug: "africa-trade-pact-gains-momentum",
    title: "Continental trade pact gains momentum as Ghana ratifies new protocols",
    excerpt:
      "Ghana has signed on to upgraded trade protocols, positioning local manufacturers to tap a vastly larger market.",
    body: [
      { type: "p", text: "Ghana has formalised its participation in upgraded continental trade protocols, a move officials say could unlock billions in cross-border commerce for local producers." },
      { type: "p", text: "The agreement reduces tariffs and standardises rules of origin, making it easier for Ghanaian goods — from processed foods to textiles — to reach neighbouring markets." },
      { type: "h2", text: "Who benefits" },
      { type: "list", items: [
        "Food and beverage exporters",
        "Textile and garment manufacturers",
        "Logistics and freight operators",
        "Small-scale cross-border traders",
      ]},
      { type: "quote", text: "A bigger market means Ghanaian factories can finally scale." },
    ],
    category: "world",
    author: "Yaa Boateng",
    date: "2026-12-08",
    readMinutes: 4,
    imageSeed: "trade",
    featured: false,
    likes: 176,
    comments: [],
  },
  {
    id: "a8",
    slug: "fintech-app-cross-border-remittances",
    title: "Local fintech app cuts the cost of sending money home",
    excerpt:
      "A Ghanaian-built remittance platform says it has halved fees for diaspora transfers, a lifeline for households reliant on support from abroad.",
    body: [
      { type: "p", text: "A Ghanaian-founded fintech has launched a remittance service that it claims halves the cost of sending money home from Europe and North America." },
      { type: "p", text: "For the many Ghanaian households supported by relatives abroad, even a single percentage point in fees is the difference between a school fee paid and a debt deferred." },
      { type: "h2", text: "Why it matters" },
      { type: "p", text: "Remittances remain one of the country's largest sources of external finance. Lowering friction keeps more of that money in the hands of families." },
      { type: "quote", text: "Every cedi that stays with the family is a cedi that builds something." },
      { type: "p", text: "Regulators said the service had passed compliance checks and would be monitored for consumer protection." },
    ],
    category: "business",
    author: "Yaa Boateng",
    date: "2026-12-07",
    readMinutes: 3,
    imageSeed: "fintech",
    featured: false,
    likes: 309,
    comments: [
      { id: "c8", author: "Auntie Akos", text: "My son sends from London — this helps a lot.", date: "2026-12-07", approved: true },
    ],
  },
  {
    id: "a9",
    slug: "community-clinics-digital-records",
    title: "Rural clinics go digital in quiet healthcare revolution",
    excerpt:
      "A pilot programme is replacing paper ledgers with tablet-based records across 40 community clinics, speeding up care and cutting lost files.",
    body: [
      { type: "p", text: "In a quiet but far-reaching shift, 40 community clinics across three regions have swapped paper ledgers for tablet-based patient records." },
      { type: "p", text: "Nurses say the system has cut the time spent hunting for files and made it easier to track immunisation schedules and follow-up visits." },
      { type: "h2", text: "Early results" },
      { type: "list", items: [
        "Faster check-in at busy clinics",
        "Fewer lost patient records",
        "Better tracking of vaccine coverage",
        "Real-time data for district health teams",
      ]},
      { type: "quote", text: "We finally know where our patients are." },
    ],
    category: "ghana",
    author: "Ama Serwaa",
    date: "2026-12-06",
    readMinutes: 4,
    imageSeed: "clinic",
    featured: false,
    likes: 224,
    comments: [],
  },
  {
    id: "a10",
    slug: "premier-league-title-race-heats-up",
    title: "Premier League title race heats up after shock result",
    excerpt:
      "A late goal stunned the league leaders and threw the title race wide open with just a handful of fixtures remaining.",
    body: [
      { type: "p", text: "The domestic football season took a dramatic turn at the weekend as a late strike denied the league leaders a win and reshaped the title race." },
      { type: "p", text: "With only a handful of matches left, three clubs are now separated by a single point at the top of the table." },
      { type: "h2", text: "The run-in" },
      { type: "p", text: "Analysts say the champion may be decided by who handles the pressure of the final fixtures — and who avoids injuries at the worst moment." },
      { type: "quote", text: "This is the most open title race in years." },
    ],
    category: "sports",
    author: "Kwesi Mensah",
    date: "2026-12-05",
    readMinutes: 3,
    imageSeed: "league",
    featured: false,
    likes: 388,
    comments: [
      { id: "c9", author: "Sule", text: "Come on my team! 🔴", date: "2026-12-05", approved: true },
    ],
  },
  // --- Articles with YouTube embeds (FR-02 / Content Seeding requirement) ---
  {
    id: "a11",
    slug: "video-inside-accra-tech-hub",
    title: "Video: Inside Accra's fastest-growing tech hub",
    excerpt:
      "We spent a day inside one of Accra's buzzing innovation hubs, where young founders are building products for the continent.",
    body: [
      { type: "p", text: "We spent a full day inside one of Accra's most energetic tech hubs, where founders in their twenties are building software for markets far beyond Ghana's borders." },
      { type: "p", text: "From agritech to language-learning apps, the corridor hums with the kind of quiet confidence that money cannot buy but talent can earn." },
      { type: "h2", text: "Watch the feature" },
      { type: "p", text: "Our video team captured the sights and sounds of a typical day — the pitches, the prototypes, and the late-night debugging sessions." },
      { type: "quote", text: "We are not building for Accra. We are building for everywhere." },
      { type: "p", text: "The hub's managers say investor interest has tripled in the past year, though they stress that mentorship matters more than capital alone." },
    ],
    category: "business",
    author: "Esi Owusu",
    date: "2026-12-04",
    readMinutes: 2,
    imageSeed: "techhub",
    featured: false,
    likes: 446,
    youtubeId: "dQw4w9WgXcQ", // demo embed id (Rick Astley) — replace with real footage
    comments: [
      { id: "c10", author: "Kojo", text: "Love seeing this side of Accra.", date: "2026-12-04", approved: true },
    ],
  },
  {
    id: "a12",
    slug: "video-explainer-2027-budget",
    title: "Video explainer: What the 2027 budget really means for you",
    excerpt:
      "Our newsroom breaks down the newly passed budget in two minutes — taxes, spending and what changes in your pocket.",
    body: [
      { type: "p", text: "Budgets are long and dense, so our team built a two-minute explainer that cuts to what actually changes for ordinary households." },
      { type: "p", text: "We walk through the revised fuel levy, the education boost, and the new small-business incentives — in plain language." },
      { type: "h2", text: "The bottom line" },
      { type: "list", items: [
        "Slightly lower fuel levy than first proposed",
        "More money for schools and clinics",
        "Tax breaks for registered small businesses",
      ]},
      { type: "quote", text: "Policy is only useful when people understand it." },
    ],
    category: "politics",
    author: "Kwame Osei",
    date: "2026-12-03",
    readMinutes: 2,
    imageSeed: "budgetvideo",
    featured: false,
    likes: 357,
    youtubeId: "aqz-KE-bpKQ", // demo embed id (Big Buck Bunny) — replace with real footage
    comments: [],
  },
];

// ---- Query helpers (in-memory demo store) ----

export function getAllArticles(): Article[] {
  return [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(slug: CategorySlug): Article[] {
  return getAllArticles().filter((a) => a.category === slug);
}

export function getFeatured(): Article[] {
  return getAllArticles().filter((a) => a.featured);
}

export function getBreaking(): Article[] {
  return getAllArticles().filter((a) => a.breaking);
}

export function getTrending(limit = 5): Article[] {
  return [...ARTICLES]
    .sort((a, b) => b.likes + b.comments.length * 10 - (a.likes + a.comments.length * 10))
    .slice(0, limit);
}

export function getRelated(article: Article, limit = 3): Article[] {
  return getAllArticles()
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, limit);
}

export function searchArticles(query: string): Article[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllArticles().filter((a) => {
    const hay = [
      a.title,
      a.excerpt,
      a.author,
      getCategory(a.category).name,
      ...a.body.map((b) => ("text" in b ? b.text : "")),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
