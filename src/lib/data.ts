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
    nav: true,
  },
  {
    slug: "governance",
    name: "Governance",
    description:
      "Power, policy and public accountability. Coverage of government, parliament, the judiciary and the people who decide Ghana's future.",
    gradient: "from-slate-800 via-slate-700 to-red-700",
    nav: true,
  },
  {
    slug: "business",
    name: "Business",
    description:
      "Markets, money and enterprise. The economy, cedi, SMEs, fintech and the deals moving Ghana forward.",
    gradient: "from-emerald-700 via-teal-600 to-emerald-500",
    nav: true,
  },
  {
    slug: "sports",
    name: "Sports",
    description:
      "Football, athletics and beyond. Black Stars, local leagues, and Ghana's champions on the pitch and the track.",
    gradient: "from-amber-600 via-yellow-500 to-lime-500",
    nav: true,
  },
  {
    slug: "entertainment",
    name: "Entertainment",
    description:
      "Music, film, culture and celebrity. Ghana's creative industry and the stars lighting up screens and stages.",
    gradient: "from-fuchsia-600 via-purple-600 to-indigo-500",
    nav: true,
  },
  {
    slug: "opinion",
    name: "Opinion",
    description:
      "Analysis and perspective. Voices on the issues that matter — bold, direct and made for debate.",
    gradient: "from-zinc-700 via-zinc-600 to-red-600",
    nav: true,
  },
  {
    slug: "world",
    name: "World",
    description:
      "Ghana in the world and the world in Ghana. Africa and international news with a clearly Ghanaian lens.",
    gradient: "from-sky-700 via-blue-600 to-cyan-500",
    nav: true,
  },
  {
    slug: "health",
    name: "Health",
    description:
      "Public health, hospitals, wellbeing and the policies that keep Ghanaians healthy.",
    gradient: "from-rose-600 via-pink-600 to-red-500",
  },
  {
    slug: "education",
    name: "Education",
    description:
      "Schools, universities, exams and the ideas shaping Ghana's next generation.",
    gradient: "from-indigo-700 via-blue-700 to-sky-600",
  },
  {
    slug: "technology",
    name: "Technology",
    description:
      "Gadgets, startups, telecoms and digital life — how technology is changing Ghana.",
    gradient: "from-violet-700 via-purple-700 to-fuchsia-600",
  },
  {
    slug: "crime",
    name: "Crime & Justice",
    description:
      "Courts, policing and the rule of law — accountability when it matters most.",
    gradient: "from-stone-800 via-neutral-700 to-red-700",
  },
];

export const NAV_CATEGORIES = CATEGORIES.filter((c) => c.nav);

export function getCategory(slug: CategorySlug): Category {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
}

export const ARTICLES: Article[] = [
  {
    id: "a1",
    slug: "parliament-approves-gh421bn-expenditure-2027",
    title: "Parliament approves GH¢421.17bn expenditure for 2027",
    excerpt:
      "The House passed the Appropriation Bill 2026 on Friday, giving the government legal backing to spend GH¢421.17 billion next year — GH¢252.17bn on government obligations and GH¢169.2bn on discretionary expenditure.",
    body: [
      { type: "p", text: "Parliament has approved GH¢421.17 billion in expenditure for the 2027 fiscal year, following the passage of the Appropriation Bill, 2026, after its consideration and third reading on Friday, December 18." },
      { type: "p", text: "The bill, passed ahead of the House's adjournment sine die, authorises withdrawals from the Consolidated Fund and other public funds to finance government expenditure for 2027. It repeals the Appropriation Act, 2025 (Act 1126), and brings the Third Meeting of the Second Session of the Ninth Parliament to a close." },
      { type: "h2", text: "Where the money goes" },
      { type: "list", items: [
        "GH¢252.17 billion — settlement of Other Government Obligations",
        "GH¢169.2 billion — discretionary expenditure",
        "Finance Minister Dr Cassiel Ato Forson moved the motion for the second and third readings and the adoption of the Budget Committee report",
        "Passage was under Article 179(2) of the 1992 Constitution, which requires estimates of public expenditure to be presented in an Appropriation Bill",
      ]},
      { type: "p", text: "Opposition MPs pressed the government on how the spending will be financed. Abena Osei-Asare, chairperson of Parliament's Public Accounts Committee, questioned the use of GH¢315 billion in revenue for compensation, goods and services, statutory funds and capital expenditure, arguing it suggested borrowing to meet interest payments. Patrick Yaw Boamah raised delayed gratuity payments and alleged unaccounted-for revenue charges by some agencies, while Mahama Tiah Abdul Kabiru described the revenue projections as unrealistic." },
      { type: "p", text: "Responding, Dr Forson said the government had no intention of borrowing to fund its expenditure, pointing to the primary surplus as the key indicator: 2.5 per cent of GDP in 2025 and 1.5 per cent in 2026, a reduction of public debt by four per cent of GDP within two years. On gratuities, he said provision had been made in the budget, with payments to follow clearance — and that some beneficiaries did not qualify, a matter referred for advice." },
    ],
    category: "governance",
    author: "Public Eye Desk",
    date: "2026-12-21",
    readMinutes: 4,
    imageSeed: "parliament",
    image: "/images/parliament-passes-2027-budget.jpg",
    imageAlt: "Lawmakers in Ghana's parliament chamber during a budget debate",
    source: "Ghanaian Times",
    sourceUrl: "https://ghanaiantimes.com.gh/parliament-approves-gh%C2%A2421-17bn-spending-for-2027/",
    featured: true,
    breaking: true,
    likes: 0,
    comments: [],
  },
  {
    id: "a2",
    slug: "cedi-slips-bog-mid-12-0275-december-22",
    title: "Cedi slips again as BoG mid hits GH¢12.0275 to the dollar",
    excerpt:
      "The Bank of Ghana's interbank mid rose 2.75 pesewas to GH¢12.0275 on Monday, while banks sold the dollar at GH¢12.10 to GH¢12.47 on Tuesday. The cedi is down 12.7 per cent against the dollar this year.",
    body: [
      { type: "p", text: "The Ghana cedi slipped further against the US dollar on Monday, December 21, with the Bank of Ghana's interbank mid rising 2.75 pesewas, or 0.23 per cent, from GH¢12.0000 on Friday, December 18, to GH¢12.0275." },
      { type: "p", text: "The central bank quoted the dollar at a buying rate of GH¢12.0215 and a selling rate of GH¢12.0335. On Tuesday, December 22, four banks sold the dollar above that mid: Societe Generale Ghana at GH¢12.10, Stanbic Bank Ghana at GH¢12.30, CalBank at GH¢12.40 and Consolidated Bank Ghana at GH¢12.47 — an average gap of 29 pesewas, or 2.41 per cent." },
      { type: "h2", text: "Pound and euro also stronger" },
      { type: "list", items: [
        "Pound sterling mid: GH¢15.3694, up 0.24 per cent",
        "Euro mid: GH¢12.8813, up 0.52 per cent",
        "Cedi down 12.7 per cent against the dollar in 2026, reversing much of last year's rally",
      ]},
      { type: "p", text: "The central bank said on December 9 that it did not anticipate foreign exchange intermediation in December but remained ready to intervene to maintain orderly market conditions. It has operated under a revised FX Operations Framework designed to balance reserve accumulation with exchange-rate stability, using inflows from the Domestic Gold Purchase Programme and export surrender requirements." },
      { type: "p", text: "Rates at branches and forex bureaux can differ from the published boards, and the Bank publishes the day's rate later in the day." },
    ],
    category: "business",
    author: "Public Eye Desk",
    date: "2026-12-22",
    readMinutes: 3,
    imageSeed: "cedi",
    image: "/images/cedi-steadies-against-dollar.jpg",
    imageAlt: "Stacks of Ghana cedi banknotes beside US dollars at a currency exchange desk",
    source: "3News",
    sourceUrl: "https://3news.com/business/finance/dollar-rate-today-22-december-2026",
    featured: true,
    likes: 0,
    comments: [],
  },
  {
    id: "a3",
    slug: "mahama-black-stars-black-challenge-trophies",
    title: "Mahama: Black Stars bring home no trophies — learn from the Black Challenge",
    excerpt:
      "President John Dramani Mahama has challenged the Black Stars to draw inspiration from Ghana's amputee world champions, contrasting the senior team's spending with its trophy drought.",
    body: [
      { type: "p", text: "President John Dramani Mahama has urged the Black Stars to take inspiration from the Black Challenge, Ghana's amputee football world champions, after contrasting the senior team's spending with its lack of major trophies." },
      { type: "p", text: "Speaking at Jubilee House on December 5 after the Black Challenge beat Morocco 1–0 in the final of the Amputee Football World Cup in Mexico on November 22, the President said: \"There are some people we spend millions of dollars on, and they don't bring any trophies back.\" He added that spending even one-fiftieth of that money on the amputee side would bring home more medals than the country could carry." },
      { type: "h2", text: "Two campaigns, opposite endings" },
      { type: "p", text: "The two national sides ended their World Cup campaigns very differently this year. The Black Stars, coached by Carlos Queiroz, went out in the round of 32 after a 1–0 defeat to Colombia in Kansas City in July, having recorded just one victory. The Black Challenge recovered from an opening defeat to lift the title in Mexico." },
      { type: "p", text: "The senior team's next test is qualification for the 2027 Africa Cup of Nations, after missing the 2025 finals in Morocco. After four matches, Ivory Coast lead Group C with 10 points, The Gambia have seven, Ghana six and Somalia none. Two teams will qualify, and the Black Stars must make up ground when the final two rounds are played in March 2027." },
      { type: "p", text: "The President directed that US$13 million linked to the Black Stars go into the Sports Fund, and rewarded the Black Challenge with a GH¢2 million donation and separate payments to players and officials. \"Our hearts keep getting broken all the time,\" he said of the senior team's defeats, adding that he would not give up on them." },
    ],
    category: "sports",
    author: "Public Eye Desk",
    date: "2026-12-07",
    readMinutes: 4,
    imageSeed: "blackstars",
    image: "/images/black-stars-friendly-win.jpg",
    imageAlt: "A Ghana footballer celebrating a goal in front of a packed stadium",
    source: "NewsGhana",
    sourceUrl: "https://newsghana.com.gh/mahama-says-costly-black-stars-bring-home-no-trophies/",
    featured: true,
    likes: 0,
    comments: [],
  },
  {
    id: "a4",
    slug: "ashanti-free-hiv-self-test-kits-men",
    title: "Ashanti deploys 400,000 free HIV self-test kits to reach men",
    excerpt:
      "Health authorities in Ashanti are taking free HIV self-test kits to lorry parks, markets, barbering shops and pharmacies across 43 districts, after men accounted for just 21.4 per cent of tests between 2022 and 2025.",
    body: [
      { type: "p", text: "The Ashanti Regional Health Directorate has launched a free HIV self-testing campaign aimed at closing a widening testing and treatment gap among men, taking kits beyond health facilities to community pharmacies, markets, lorry parks, barbering shops, mechanic workshops and gyms." },
      { type: "p", text: "The Know Your HIV Status (KYS) campaign, launched in Kumasi on December 21 under the theme \"Test Yourself, Know It, Own It\", will cover all 43 districts of the region. The Ghana Health Service says 400,000 kits have been supplied by the National AIDS/STI Control Programme, with at least 100 community pharmacies serving as distribution points." },
      { type: "h2", text: "The gap in the numbers" },
      { type: "list", items: [
        "Between 2022 and 2025, facilities conducted 1,163,340 HIV tests — about 38,000 returned positive",
        "Only 249,271 of those tests (21.4%) were conducted on men; women accounted for 78.6%",
        "An estimated 68,354 people are living with HIV in the region; 44,653 are on treatment, leaving about 23,700 unaware of their status or not on treatment",
        "Only 51% of men living with HIV receive treatment, compared with 78.3% of women",
      ]},
      { type: "p", text: "Regional Director of Health Services Dr Fred Adomako-Boateng said the testing gap had become a treatment gap: of 32,407 people who started antiretroviral treatment between 2022 and 2025, only 9,507 (29.3%) were men. \"Waiting for men at the facility has not closed this gap, and it never will. We have to be more aggressive and go to where the men are,\" he said." },
      { type: "p", text: "A reactive self-test result does not confirm HIV infection. The directorate says anyone with a reactive result must visit a health facility for confirmatory testing before being linked to care and treatment, and that district HIV focal persons and community health workers will support distribution and follow-up." },
    ],
    category: "health",
    author: "Public Eye Desk",
    date: "2026-12-21",
    readMinutes: 4,
    imageSeed: "clinics",
    image: "/images/community-clinics-digital-records.jpg",
    imageAlt: "A health worker at a clinic in Ghana",
    source: "MyJoyOnline",
    sourceUrl: "https://www.myjoyonline.com/health-authorities-adopt-self-testing-among-men-to-reduce-hiv-infections/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a5",
    slug: "waec-2026-wassce-private-results",
    title: "WAEC releases 2026 WASSCE private candidates' results",
    excerpt:
      "Provisional results for the second series of the 2026 WASSCE for private candidates are out. Of 33,887 registered candidates, 354 had their entire results cancelled over malpractice, and 639 lost subject results.",
    body: [
      { type: "p", text: "The West African Examinations Council (WAEC) has released the provisional results of the 2026 West African Senior School Certificate Examination (WASSCE) for Private Candidates, Second Series, in a statement dated December 18." },
      { type: "p", text: "A total of 33,887 candidates registered — 14,073 males and 19,814 females — including 22 visually impaired candidates and one hearing-impaired candidate. Some 2,463 registered candidates were absent." },
      { type: "h2", text: "Malpractice and core-subject performance" },
      { type: "list", items: [
        "Entire results of 354 candidates cancelled; subject results of 639 candidates cancelled",
        "Offences included collusion, impersonation, bringing foreign materials and mobile phones into halls, and seeking external assistance",
        "Candidates with A1–C6 in core subjects: Social Studies 78.47%, English Language 76.08%, Core Mathematics 41.43%, Integrated Science 26.89%",
      ]},
      { type: "p", text: "Candidates can check their results through the WAECDirect Ghana portal (ghana.waecdirect.org) using their examination index number, date of birth, and the serial number and PIN on a result-checker voucher, selecting WASSCE (Private) and 2026. Those with cancelled results should visit WAEC's irregularity portal for further information." },
      { type: "p", text: "WAEC warned candidates against scammers who contact them and demand mobile-money payments in exchange for upgrading grades, stressing that its results database is secure and that results can be authenticated through official channels." },
    ],
    category: "education",
    author: "Public Eye Desk",
    date: "2026-12-18",
    readMinutes: 3,
    imageSeed: "free-shs",
    image: "/images/free-shs-expands-technical-institutes.jpg",
    imageAlt: "A student welding under an instructor's guidance in a technical training workshop",
    source: "Okay News",
    sourceUrl: "https://www.okaynews.com/ghana-waec-private-wassce-second-series-results-december-2026/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a6",
    slug: "ghana-5g-launch-festive-season-nca-30",
    title: "Ghana sets 5G launch for festive season as NCA turns 30",
    excerpt:
      "Communications Minister Samuel Nartey George has announced Ghana's 5G network will launch this festive season, following a one-month live test across all networks. No exact date has been given.",
    body: [
      { type: "p", text: "Ghana's fifth-generation (5G) mobile network will be officially launched this festive season, Communications, Digital Technology and Innovations Minister Samuel Nartey George announced on Monday, December 21, at the 30th anniversary celebration of the National Communications Authority (NCA) in Accra." },
      { type: "p", text: "The minister said the rollout would bring faster and more reliable internet, wider connectivity and cheaper data. No exact launch date was given. The announcement follows a policy directive issued on December 18 ordering a one-month live test of 5G across all networks, after MTN subscribers briefly spotted a 5G icon on their phones." },
      { type: "h2", text: "Who has the spectrum?" },
      { type: "list", items: [
        "MTN Ghana took two 700 MHz lots for $100.9 million and three 3 GHz lots for $101.1 million, both on 15-year licences",
        "Telecel Ghana was awarded the three 2.3 GHz lots it applied for",
        "The National Communications Authority removed the wholesale exclusivity held by Next Gen Infraco on July 15, 2026, opening the market to operators",
        "Government target: 70 per cent population coverage by March 2027",
      ]},
      { type: "p", text: "Ghana's mobile market is served by MTN, Telecel and AT. The NCA, set up in 1996 when the country had about 14,000 mobile subscriptions, now counts more than 44 million mobile subscriptions, over 30 million mobile data subscriptions and more than 27 million active mobile money accounts. The government is also pursuing a plan to train one million coders." },
      { type: "p", text: "For subscribers, the practical questions remain which handsets will connect, how quickly coverage reaches towns outside Accra and Kumasi, and whether data bundles will actually come down in price as promised. Operators have yet to announce 5G bundle prices." },
    ],
    category: "technology",
    author: "Public Eye Desk",
    date: "2026-12-21",
    readMinutes: 4,
    imageSeed: "5g",
    image: "/images/ghana-5g-coverage-doubles.jpg",
    imageAlt: "A person using a mobile phone on a busy street in Accra",
    source: "NewsGhana",
    sourceUrl: "https://newsghana.com.gh/ghana-sets-5g-launch-for-festive-season-as-nca-turns-30/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a7",
    slug: "fidelity-bank-ipo-gse-165bn",
    title: "Fidelity Bank lists on GSE after record GH¢1.65bn IPO",
    excerpt:
      "Fidelity Bank Ghana PLC raised GH¢1.6488 billion — the largest equity offer by a bank on the Ghana Stock Exchange — and began trading on Monday, December 21, under the ticker FBG.",
    body: [
      { type: "p", text: "Fidelity Bank Ghana PLC has commenced trading on the Main Market of the Ghana Stock Exchange under the ticker symbol FBG, after raising GH¢1.65 billion in what the bank describes as the largest equity offer by a bank on the exchange." },
      { type: "p", text: "The offer of 160 million ordinary shares at GH¢10 each opened on November 30 and closed on December 11, 2026. Applications totalled GH¢1,648,800,000 — 103.1 per cent of the GH¢1.6 billion target — and 164.88 million shares were allotted, including 4.88 million additional shares sold by existing shareholders to meet excess demand. Every successful applicant received 100 per cent of the shares they applied for; 86.5 per cent went to institutional investors and 13.5 per cent to individuals." },
      { type: "h2", text: "New money, and a note on the numbers" },
      { type: "p", text: "Not all of the GH¢1.65 billion is new capital for the bank. The prospectus shows only 25 million were new shares raising GH¢250 million for the bank, while 135 million existing shares worth GH¢1.35 billion went to selling shareholders. Part of the capital raised will be invested in technology and strengthened cybersecurity systems, after serious cybersecurity threats faced by the industry during the offer period." },
      { type: "p", text: "Founder Edward Effah said listing in the bank's 20th anniversary year \"opens our ownership to the customers we serve, and our own staff\". The bank has grown from its beginnings as Fidelity Discount House in 1998 into a universal bank with 84 branches and more than 8,000 agency banking points." },
    ],
    category: "business",
    author: "Public Eye Desk",
    date: "2026-12-22",
    readMinutes: 4,
    imageSeed: "fintech",
    image: "/images/fintech-app-cross-border-remittances.jpg",
    imageAlt: "A market trader holding a smartphone showing a payment confirmation",
    source: "Ghana News Agency",
    sourceUrl: "https://www.ghanabusinessnews.com/2026/12/22/fidelity-bank-raises-gh%C2%A21-65b-in-record-ipo/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a8",
    slug: "accra-kumasi-gridlock-minority-military-engineers",
    title: "Accra-Kumasi gridlock: Minority wants military engineers to open temporary lanes",
    excerpt:
      "Parliament's Minority has called on the government to deploy the 48 Engineer Regiment to open temporary lanes on the stalled Accra-Kumasi dualisation before Christmas — a move it says could cut congestion by about 40 per cent.",
    body: [
      { type: "p", text: "The Minority Caucus in Parliament has called on the government to deploy engineers from the Ghana Armed Forces to open temporary lanes on abandoned sections of the Accra-Kumasi Highway dualisation project before Christmas, to ease worsening traffic congestion on the country's busiest national corridor." },
      { type: "p", text: "Speaking on Monday, December 21, Kennedy Osei Nyarko, Ranking Member on the Roads and Transport Committee, said thousands of commuters, traders, commercial drivers, students and families had been stranded for hours in recent days, with sections of the dualisation left idle and traffic diverted onto single lanes that could not carry the volume of vehicles." },
      { type: "h2", text: "The Minority's three measures" },
      { type: "list", items: [
        "Deploy the 48 Engineer Regiment to work on uncompleted sections using stabilised laterite to make them motorable on a temporary basis",
        "Open the temporary lanes before Christmas, with signage, traffic warnings and Motor Traffic and Transport Department (MTTD) support",
        "Regularly grade and water the temporary lanes through the festive period to control dust",
      ]},
      { type: "p", text: "The caucus also called for funds to be released and contractors paid — outstanding claims under the Ministry of Roads and Highways rose from GH¢17.66 billion in December 2024 to GH¢34.51 billion by September 2026, a 95.4 per cent increase — and for all eight bypasses on the stretch to be completed. It demanded a project-by-project report on the 77 Big Push road projects worth GH¢67 billion, of which only 28 had progress reported in the Ministry's 2027 programme-based estimates." },
      { type: "p", text: "Roads and Highways Minister Kwame Governs Agbodza rejected the charge that work had stalled, saying contractors were back on site and no inherited project had been abandoned. Eric Kevin Elikem Kotoko, Deputy Chief Executive of the Forestry Commission, said grading, rolling and watering would be enough to make the stretch motorable, and that naming laterite only adds cost and technicalities to a temporary fix." },
    ],
    category: "ghana",
    author: "Public Eye Desk",
    date: "2026-12-21",
    readMinutes: 4,
    imageSeed: "accra-bus",
    image: "/images/accra-clean-transport-plan-2027.jpg",
    imageAlt: "A bus on a wide avenue in Accra with a cycle lane beside it",
    source: "GhanaWeb",
    sourceUrl: "https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Gridlock-Minority-wants-military-engineers-deployed-2067024",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a9",
    slug: "reffa-awards-2026-nawi-no-man-of-god",
    title: "REFFA Awards 2026: Kenya's Nawi and Ghana's No Man of God lead Accra gala",
    excerpt:
      "Kenya's Nawi: Dear Future Me took Best Picture at the five-day REFFA festival, while Ghana's No Man of God won five prizes including Best Ghanaian Film and Best Actor for Majid Michel.",
    body: [
      { type: "p", text: "The 2026 Regal Film Festival and Awards (REFFA) concluded on Saturday, December 12, after five days of screenings, industry panels and cultural showcases at the La Palm Royal Beach Hotel in Accra." },
      { type: "p", text: "The festival drew participants from over 36 countries and featured 314 film entries. Kenya's Nawi: Dear Future Me was the big winner, taking Best Picture at the gala at the Palms Convention Centre, while Ghana's No Man of God took five awards." },
      { type: "h2", text: "The Ghanaian winners" },
      { type: "list", items: [
        "Best Ghanaian Film: No Man of God",
        "Best Actor (Male): Majid Michel — No Man of God",
        "Best Supporting Actor (Male): Adjetey Anang — No Man of God",
        "Most Promising Actor: Gadede Segbefia-No Man of God",
        "Achievement in Editing: Magdalene Morton — No Man of God",
        "Best Director and Best Debut Film: Nana Kofi Asihene — Two",
        "Best Comedy Film and Achievement in Soundtrack: Vibes – The Movie",
      ]},
      { type: "p", text: "President John Dramani Mahama attended the awards, alongside the Ga Mantse, King Tackie Teiko Tsuru II, Archbishop Nicholas Duncan-Williams and Sir Sam Jonah. Veteran actors Fred Amugi, Emmanuel Armah, Paa George and Grace Omaboe, and filmmaker Kwaw Ansah, were honoured with Lifetime Achievement awards." },
      { type: "p", text: "Mahama questioned whether the local industry is ready to absorb more public money, noting that the GH¢20 million film fund provided last year has not yet been put to use." },
    ],
    category: "entertainment",
    author: "Public Eye Desk",
    date: "2026-12-14",
    readMinutes: 4,
    imageSeed: "film",
    image: "/images/ghanaian-film-wins-continental-award.jpg",
    imageAlt: "A filmmaker raising a golden trophy on stage as the audience applauds",
    source: "MyJoyOnline",
    sourceUrl: "https://www.myjoyonline.com/reffa-holds-historic-five-day-celebration-of-global-cinema-and-culture-for-2026-edition/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a10",
    slug: "basake-holy-stars-zito-head-coach",
    title: "Basake Holy Stars appoint Abdul Karim Zito as head coach",
    excerpt:
      "The Western Region club has turned to the veteran coach to steer them away from the Ghana Premier League relegation zone, two points above the drop with 15 matches played.",
    body: [
      { type: "p", text: "Basake Holy Stars have appointed experienced Ghanaian coach Abdul Karim Zito as their new head coach for the remainder of the 2026/27 Ghana Premier League campaign, the club announced on Sunday, December 20." },
      { type: "p", text: "Zito replaces Abdulai Gazale, who recently departed the club to take charge of fellow Premier League side Karela United. He inherits a side sitting 14th in the league standings with 17 points from 15 matches — five victories, two draws and eight defeats — just two points above the relegation zone." },
      { type: "h2", text: "A coach with a track record" },
      { type: "p", text: "Zito won the FA Cup with Asante Kotoko last season before stepping down in February, and steered AshantiGold 04 back into the top division before his exit on October 27. He previously led Dreams FC to promotion in 2018, the 2023 FA Cup and the CAF Confederation Cup semi-finals, and coached Ghana's under-20 Black Satellites to the 2021 Africa Cup of Nations crown." },
      { type: "p", text: "Without Zito on the bench on Sunday, Holy Stars lost 2–0 away to FC Samartex 1996 in Samreboi. His first match in charge is a home game against Aduana FC over the Christmas Matchweek 16 weekend, between December 25 and 27, followed by a trip to former side Asante Kotoko in Kumasi on January 3." },
    ],
    category: "sports",
    author: "Public Eye Desk",
    date: "2026-12-21",
    readMinutes: 3,
    imageSeed: "premier-league",
    image: "/images/premier-league-title-race-heats-up.jpg",
    imageAlt: "Two players contesting a header in a packed stadium",
    source: "3News",
    sourceUrl: "https://3news.com/sports/football/basake-holy-stars-abdul-karim-zito-coach",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a11",
    slug: "korle-bu-labs-shut-allied-health-directorate",
    title: "Korle Bu labs shut as allied health staff demand own directorate",
    excerpt:
      "Laboratory services at Korle Bu Teaching Hospital were shut down on Monday as allied health professionals stepped up a dispute over who manages their professions, with a nationwide strike threatened if talks fail by Christmas.",
    body: [
      { type: "p", text: "Allied health professionals at Korle Bu Teaching Hospital have shut down laboratory services, stepping up a dispute over who manages their professions just days before a union deadline for a nationwide strike." },
      { type: "p", text: "Workers began wearing red armbands on Monday, December 21, saying hospital management and the Ministry of Health had left their concerns unanswered for months. Edward Ayem, Acting Chairman of the Korle Bu chapter of the Ghana Federation of Allied Health Professions, said the action was not about pay: \"We are not asking for conditions of service.\"" },
      { type: "h2", text: "What the staff want" },
      { type: "list", items: [
        "A separate Allied Health Directorate at the hospital, with an interim director while a permanent structure is set up",
        "Reinstatement of Dr Michael Amo-Omari as head of the Laboratory Sub-BMC",
        "Return of the Maternity and Korle Bu Blood Bank laboratories, with their 2027 budgets, equipment, staff and oversight",
        "An end to administrative interference in their professional structures",
      ]},
      { type: "p", text: "More than 22 allied health professions currently sit under the hospital's Medical Affairs Directorate. Ayem said that arrangement shuts them out of key decisions about their own work. A committee set up by the Health Minister finished its work in May, but staff say they have yet to receive a directive on its recommendations." },
      { type: "p", text: "The shutdown comes alongside a notice from the Medical Laboratory Professional Workers' Union (MELPWU), which has threatened a nationwide strike by laboratory staff if the Ministry of Health does not settle the dispute by Friday, December 25. Board Chairman Prof Titus Beyuo said on December 17 that management was engaging the staff and working with the ministry." },
    ],
    category: "health",
    author: "Public Eye Desk",
    date: "2026-12-21",
    readMinutes: 4,
    imageSeed: "korle-bu",
    image: "/images/korle-bu-commission-flags-delayed-equipment.jpg",
    imageAlt: "The Korle Bu Teaching Hospital building with ambulances outside",
    source: "NewsGhana",
    sourceUrl: "https://newsghana.com.gh/korle-bu-labs-shut-as-allied-health-staff-demand-own-directorate/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a12",
    slug: "shama-junction-mob-attack-two-dead",
    title: "Two young men die in suspected mob attack at Shama Junction",
    excerpt:
      "Ernest Asare, 19, and Prosper Cobbina, 23, were accused of stealing scrap iron rods and beaten by residents on the night of December 10. One suspect has surrendered; families say no one has been arrested.",
    body: [
      { type: "p", text: "Two young men have died following a suspected mob attack at Shama Junction, Nkwanta, in the Western Region, amid allegations that they were severely assaulted and forced to drink petrol." },
      { type: "p", text: "The victims, Ernest Asare, 19, and Prosper Cobbina, 23, were reportedly accused of theft on the night of Thursday, December 10. Accounts indicate they were dragged by residents and beaten with iron rods, bricks and bicycle chains. Ernest's brother rushed to the scene in an attempt to rescue him and take him to hospital, but the alleged attackers reportedly continued assaulting the two men. In an account attributed to his brother, Ernest maintained his innocence and said he had been forced to drink petrol." },
      { type: "h2", text: "Investigation under way" },
      { type: "p", text: "The deaths have been brought to the attention of the relevant authorities, and the bodies have been deposited at St Andrew's Mortuary in Shama. One person suspected of participating in the attack reportedly turned himself in to the Shama District Police, saying he knows others who allegedly took part and is willing to provide information. He has been taken into custody." },
      { type: "p", text: "Ten days later, the families were still demanding answers. They told MyJoyOnline on December 21 that the young men had been sent by a man known as Body to collect scrap iron rods on his behalf, that no one had come forward to claim they stole the materials, and that they had not been given autopsy findings or told whether Body remained in police custody. They called on the Inspector-General of Police to visit Shama Nkwanta personally and investigate concerns about repeated mob attacks on people accused of wrongdoing." },
    ],
    category: "crime",
    author: "Public Eye Desk",
    date: "2026-12-11",
    readMinutes: 4,
    imageSeed: "cybercrime",
    image: "/images/police-break-cyberfraud-syndicate.jpg",
    imageAlt: "Police officers carrying seized equipment during an operation",
    source: "MyJoyOnline",
    sourceUrl: "https://www.myjoyonline.com/two-young-men-killed-in-suspected-mob-attack-at-shama-junction-victims-allegedly-forced-to-drink-petrol/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a13",
    slug: "ghana-russia-alabuga-jobs-deal",
    title: "Ghana signs jobs deal with Russia's Alabuga zone — and the questions it raises",
    excerpt:
      "Ghana's Labour Minister signed a worker-recruitment agreement with the Alabuga Special Economic Zone on October 29. The zone has been under US sanctions since 2024 for assembling drones for the Russian military.",
    body: [
      { type: "p", text: "Ghana's Labour Minister, Emmanuel Agyekum, has signed a worker-recruitment agreement with the director of Russia's Alabuga Special Economic Zone in the Tatarstan region, an industrial hub hosting 48 companies and seeking more than 75,000 workers." },
      { type: "p", text: "Under the agreement, the Ministry of Labour will coordinate recruitment, verify job offers and give workers orientation before they leave. The talks also cover business links, education, research, religion and culture. Agyekum said the deal was \"not only on labour exchange\" but also business-to-business cooperation and academic exchanges." },
      { type: "h2", text: "The sanctions record" },
      { type: "p", text: "Alabuga has been under United States sanctions since February 23, 2024, when the Treasury designated the zone for maintaining a contract with the Russian military to assemble Geran-2 unmanned aerial vehicles. In May 2026, the UK targeted people and organisations connected to Alabuga Start, a programme that brings foreign workers to the zone — reports by international media have raised concerns about recruitment practices, working conditions and exposure to chemicals. Alabuga denies the allegations and says all fields of work are listed on its website." },
      { type: "p", text: "The published account of the Ghana agreement does not say whether Ghanaians will be recruited into Alabuga Start, and no public statement has set out how the ministry will vet offers from the zone or what wages workers can expect. The agreement's text has not been published." },
      { type: "p", text: "The deal comes alongside wider diplomacy between Accra and Moscow. Foreign Affairs Minister Samuel Okudzeto Ablakwa announced on October 31 that Russia had agreed Ghanaians may no longer fight in its war against Ukraine — after the minister said in August that about 272 Ghanaians had been recruited into the conflict. Ghana's government says the commitment covers both irregular recruitment and voluntary enlistment." },
    ],
    category: "world",
    author: "Public Eye Desk",
    date: "2026-12-14",
    readMinutes: 5,
    imageSeed: "africa-trade",
    image: "/images/africa-trade-pact-gains-momentum.jpg",
    imageAlt: "Containers being loaded onto a cargo ship at a busy port",
    source: "Ghanamma",
    sourceUrl: "https://www.ghanamma.com/2026/12/14/alabuga-ghanas-russian-jobs-partner-is-under-us-sanctions/",
    featured: false,
    likes: 0,
    comments: [],
  },
  {
    id: "a14",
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
    date: "2026-12-21",
    readMinutes: 4,
    imageSeed: "opinion",
    image: "/images/opinion-the-cost-of-silence.jpg",
    imageAlt: "A citizen raising a placard toward a vast sunset sky over the city",
    featured: false,
    likes: 0,
    comments: [],
  },
];

// ---- Query helpers (news store) ----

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

/** CDR-style relative freshness label, e.g. "2 hours ago", "Yesterday". */
export function formatRelative(iso: string): string {
  const then = new Date(iso).getTime();
  const diff = Math.max(0, Date.now() - then);
  const MIN = 60_000;
  const HOUR = 60 * MIN;
  const DAY = 24 * HOUR;
  const WEEK = 7 * DAY;
  const MONTH = 30 * DAY;
  const YEAR = 365 * DAY;

  if (diff < HOUR) {
    const m = Math.floor(diff / MIN);
    return m <= 1 ? "Just now" : `${m} minutes ago`;
  }
  if (diff < DAY) {
    const h = Math.floor(diff / HOUR);
    return h === 1 ? "1 hour ago" : `${h} hours ago`;
  }
  if (diff < WEEK) {
    const d = Math.floor(diff / DAY);
    return d === 1 ? "Yesterday" : `${d} days ago`;
  }
  if (diff < MONTH) {
    const w = Math.floor(diff / WEEK);
    return w === 1 ? "1 week ago" : `${w} weeks ago`;
  }
  if (diff < YEAR) {
    const mo = Math.floor(diff / MONTH);
    return mo === 1 ? "1 month ago" : `${mo} months ago`;
  }
  const y = Math.floor(diff / YEAR);
  return y === 1 ? "1 year ago" : `${y} years ago`;
}
