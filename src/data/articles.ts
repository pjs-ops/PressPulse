import type { Article } from '../types';

export const sampleArticles: Article[] = [
  // --- POLITICS ---
  {
    id: 'demo-1',
    title: 'Parliament Clears Historic Digital Governance and Citizen Privacy Bill',
    slug: 'parliament-clears-historic-digital-governance-and-citizen-privacy-bill',
    excerpt: 'The bipartisan consensus marks a defining turning point for public data safeguards and citizen digital entitlements across central and state tiers.',
    content: `The Union Parliament concluded a landmark debate today, passing the comprehensive Digital Governance and Privacy Framework Bill with broad bipartisan support. The new statute establishes rigorous benchmarks for algorithmic transparency in public distribution systems and mandates strict encryption protocols for citizen databases.

Under the provisions of the new law, state authorities must establish independent privacy compliance tribunals within twelve months. Citizens will gain statutory rights to inspect automated records used in agricultural credit assessments, subsidy disbursements, and urban welfare entitlements.

Opposition leaders and constitutional experts praised key amendments that shielded decentralized investigative reporting and civil society data access from arbitrary classification. The legislation now proceeds to presidential assent and is slated to come into force ahead of the upcoming fiscal year.`,
    category: 'politics',
    author: 'Aarav Deshmukh',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-24T09:30:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=1200&auto=format&fit=crop&q=80',
    tags: ['Parliament', 'Governance', 'Legislation', 'Privacy'],
    language: 'en',
    status: 'published',
    featured: true,
    trending: true,
  },
  {
    id: 'demo-2',
    title: 'Supreme Court Constitutional Bench To Review Federal Fiscal Revenue Powers',
    slug: 'supreme-court-constitutional-bench-to-review-federal-fiscal-revenue-powers',
    excerpt: 'A five-judge constitutional bench initiates daily hearings examining the constitutional balance of fiscal devolutions between the Centre and coastal states.',
    content: `The Supreme Court commenced seminal proceedings this morning to reconsider constitutional mechanisms governing interstate goods devolution and resource-sharing pacts. Senior advocates representing four regional coalitions argued that statutory cess levies increasingly circumvent statutory devolution equations established by successive Finance Commissions.

Chief Justice presiding noted that fiscal federalism constitutes an intrinsic pillar of the constitutional architecture. The hearing will assess the legality of unilateral statutory revisions to natural resource royalties and maritime port surcharges.

State finance ministers submitted detailed white papers documenting shortfalls in infrastructure grant reimbursements over recent budgetary cycles. The Attorney General is scheduled to present the central government’s rejoinder on sovereign revenue stabilization later this week.`,
    category: 'politics',
    author: 'Sunita Rao',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-22T14:15:00Z',
    readingTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&auto=format&fit=crop&q=80',
    tags: ['Supreme Court', 'Constitution', 'Federalism', 'Law'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: true,
  },
  {
    id: 'demo-3',
    title: 'Election Commission Unveils Real-Time Digital Campaign Expenditure Audit Tool',
    slug: 'election-commission-unveils-real-time-digital-campaign-expenditure-audit-tool',
    excerpt: 'New AI-powered auditing platform aims to track sponsored social media blitzes and illicit campaign micro-targeting ahead of upcoming assembly polls.',
    content: `The Election Commission has formally rolled out an automated expenditure auditing architecture designed to detect undeclared digital advertising expenditures and synthetic video deepfakes during electoral campaigns.

The system interfaces with API feeds from certified social networks and national payment gateways to map advertising spikes against candidate filings within minutes. District electoral officers across five states will undergo intensive calibration workshops this month.

Political parties have been instructed to designate authorized digital coordinators responsible for submitting verified ledger credentials prior to running paid digital endorsements.`,
    category: 'politics',
    author: 'Vikram Joshi',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-19T11:00:00Z',
    readingTime: 3,
    imageUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=1200&auto=format&fit=crop&q=80',
    tags: ['Elections', 'Technology', 'Transparency'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: false,
  },

  // --- TECHNOLOGY ---
  {
    id: 'demo-4',
    title: 'India Unveils First Indigenous 64-Qubit Superconducting Quantum Processor',
    slug: 'india-unveils-first-indigenous-64-qubit-superconducting-quantum-processor',
    excerpt: 'Engineered at the National Quantum Mission labs, the quantum processor demonstrates 99.4% gate fidelity and opens pathways for secure quantum cryptography.',
    content: `In a watershed scientific milestone, researchers at the National Quantum Technology Center in Pune announced the successful deployment and calibration of ‘Drishti-64’, India’s first indigenously fabricated 64-qubit superconducting quantum processor.

Operating at dilution temperatures below 15 millikelvin, the system sustained two-qubit gate fidelities exceeding 99.4%, outperforming initial target thresholds. The processor architecture leverages planar microwave resonators micro-patterned on high-purity sapphire substrates.

The consortium confirmed that preliminary cloud compute access will be granted to pharmaceutical research institutions and materials science laboratories starting next quarter for molecular folding simulations and secure satellite communications.`,
    category: 'technology',
    author: 'Dr. Nikhil Kulkarni',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-25T08:00:00Z',
    readingTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&auto=format&fit=crop&q=80',
    tags: ['Quantum Computing', 'Science', 'Innovation', 'Hardware'],
    language: 'en',
    status: 'published',
    featured: true,
    trending: true,
  },
  {
    id: 'demo-5',
    title: 'Open Source AI Models Challenge Proprietary Silicon Valley Monopolies',
    slug: 'open-source-ai-models-challenge-proprietary-silicon-valley-monopolies',
    excerpt: 'Decentralized developer communities and university consortia release compact, efficient models that match proprietary frontier systems at a fraction of the compute cost.',
    content: `A quiet revolution in synthetic intelligence architecture is reshaping the global technology ecosystem. Compact models boasting between 7 billion and 32 billion parameters, optimized through novel synthetic distillation techniques, are now regularly surpassing massive frontier proprietary engines across coding and multi-lingual translation benchmarks.

For startups and enterprise developers across the Global South, this transition represents economic liberation from staggering cloud inference API invoices. Local enterprises are deploying these models on commodity on-premise hardware with full data sovereignty.

Regulatory bodies have also embraced open weights, noting that public inspectability of model parameters provides the sole viable foundation for transparent bias auditing and ethical verification.`,
    category: 'technology',
    author: 'Neha Merchant',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-21T16:45:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80',
    tags: ['AI', 'Open Source', 'Software', 'Computing'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: false,
  },
  {
    id: 'demo-6',
    title: 'Solid-State Battery Breakthrough Promises 1,000 Km Range on Ten-Minute Charge',
    slug: 'solid-state-battery-breakthrough-promises-1000-km-range-on-ten-minute-charge',
    excerpt: 'Novel ceramic electrolyte membranes eliminate dendrite degradation, clearing hurdles for commercial automotive manufacturing by late 2027.',
    content: `A joint engineering team from IIT Bombay and an automotive startup has demonstrated a pouch-cell solid-state battery that endures 1,800 rapid recharge cycles without measurable thermal runaway or capacity decline.

By synthesizing a nano-structured composite ceramic separator, researchers prevented lithium dendrite penetration that historically caused catastrophic short circuits in metal-anode batteries. The design achieves an energy density of 480 Wh/kg, roughly double conventional lithium-ion chemistries.

Automotive OEMs have inked early commercialization agreements to begin pilot vehicle track testing at the NATRAX automotive test facility in early 2027.`,
    category: 'technology',
    author: 'Siddharth Patil',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-18T10:20:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?w=1200&auto=format&fit=crop&q=80',
    tags: ['CleanTech', 'EV', 'Energy', 'Engineering'],
    language: 'en',
    status: 'draft',
    featured: false,
    trending: false,
  },

  // --- BUSINESS ---
  {
    id: 'demo-7',
    title: 'RBI Initiates Cross-Border Digital Rupee Settlement Corridor with Southeast Asia',
    slug: 'rbi-initiates-cross-border-digital-rupee-settlement-corridor-with-southeast-asia',
    excerpt: 'Direct bilateral central bank digital currency bridges drastically reduce merchant remittance costs and eliminate dollar intermediation friction.',
    content: `The Reserve Bank of India, alongside monetary authorities from Singapore, Malaysia, and the UAE, announced the go-live of the ‘Project Setu’ wholesale cross-border CBDC remittance nexus.

The decentralized liquidity clearing architecture enables international trade contracts to be executed and settled instantly against local central bank ledger reserves. Early trade data indicates transaction costs plummeted by 82% compared to traditional legacy SWIFT correspondent banking chains.

Manufacturing exporters in industrial clusters such as Pune, Coimbatore, and Surat hailed the corridor as a transformative liquidity catalyst for small-scale exporters who previously shouldered punishing exchange spread deductions.`,
    category: 'business',
    author: 'Rajiv Chawla',
    authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-23T12:00:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1200&auto=format&fit=crop&q=80',
    tags: ['Economy', 'Banking', 'Fintech', 'Trade'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: true,
  },
  {
    id: 'demo-8',
    title: 'Semiconductor Fabrication Park in Dholera Begins Pilot Silicon Ingot Slicing',
    slug: 'semiconductor-fabrication-park-in-dholera-begins-pilot-silicon-ingot-slicing',
    excerpt: 'The $14 billion manufacturing ecosystem crosses a critical engineering threshold with cleanroom qualification for 28-nanometer wafers.',
    content: `Marking a monumental leap toward manufacturing self-reliance, the flagship semiconductor fabrication complex in Dholera initiated commercial cleanroom trials today. Engineers successfully completed pilot slicing, polishing, and chemical lithography etching on 300mm silicon wafers.

The facility’s 28-nanometer nodes are targeted primarily at automotive microcontrollers, smart energy meters, and industrial telecom hardware. The plant relies on closed-loop ultra-pure water recycling and dedicated green hydrogen turbine power grids.

Global electronics assembly conglomerates have already secured advance purchase commitments for more than 40% of the initial 2027 output quota.`,
    category: 'business',
    author: 'Ananya Singhania',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-20T15:30:00Z',
    readingTime: 5,
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&auto=format&fit=crop&q=80',
    tags: ['Manufacturing', 'Semiconductors', 'Economy'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: false,
  },
  {
    id: 'demo-9',
    title: 'Indian Venture Capital Inflows Pivot to DeepTech, Climate Resilience, and Bio-Agri',
    slug: 'indian-venture-capital-inflows-pivot-to-deeptech-climate-resilience-and-bio-agri',
    excerpt: 'Private capital moves decisively away from consumer delivery apps toward precision agriculture, carbon sequestration, and advanced robotics.',
    content: `Quarterly venture capital investment indices revealed a tectonic shift in early-stage risk allocations across Mumbai and Bengaluru finance corridors. Seed and Series-A funding rounds directed into deeptech and climate resilience ventures grew 140% year-on-year, eclipsing quick-commerce and consumer social platforms.

Venture partners cited institutional investor mandates requiring verifiable carbon mitigation metrics and tangible patent portfolios. Agricultural bio-tech enterprises developing drought-resilient bio-fertilizers commanded premium valuations.

The trend underscores maturity within the Indian founder ecosystem as engineering talent addresses structural food security and climate adaptation challenges.`,
    category: 'business',
    author: 'Rajiv Chawla',
    authorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-17T09:15:00Z',
    readingTime: 3,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
    tags: ['Venture Capital', 'Startups', 'ClimateTech'],
    language: 'en',
    status: 'draft',
    featured: false,
    trending: false,
  },

  // --- ENTERTAINMENT ---
  {
    id: 'demo-10',
    title: 'Marathi Cinema Strikes Gold at Venice Film Festival with Poignant Rural Drama',
    slug: 'marathi-cinema-strikes-gold-at-venice-film-festival-with-poignant-rural-drama',
    excerpt: 'Director Chaitanya Tamhane’s latest directorial effort ‘Mati Ani Aakash’ wins the Silver Lion for its poetic examination of agrarian kinship.',
    content: `The 83rd Venice International Film Festival witnessed a resounding standing ovation this evening as ‘Mati Ani Aakash’ (Soil and Sky), an independent Marathi feature, was awarded the prestigious Silver Lion Grand Jury Prize.

Shot entirely on location in the drought-prone drylands of Marathwada with non-professional farmers in lead roles, the film chronicles three generations of a shepherd family navigating shifting weather patterns and urban migration. Critics unanimously lauded the hypnotic cinematography and authentic musical score performed on indigenous folk string instruments.

Speaking during the post-screening press symposium, the director dedicated the laurel to rural farming communities whose cultural endurance remains cinema’s most vital muse.`,
    category: 'entertainment',
    author: 'Pooja Kadam',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-23T18:00:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80',
    tags: ['Cinema', 'Venice', 'Culture', 'Film'],
    language: 'en',
    status: 'published',
    featured: true,
    trending: true,
  },
  {
    id: 'demo-11',
    title: 'Classical Music and Sound Heritage Archive Restores 10,000 Rare Raag Recordings',
    slug: 'classical-music-and-sound-heritage-archive-restores-10000-rare-raag-recordings',
    excerpt: 'Centuries of vocal improvisations by Hindustani and Carnatic maestros are digitally restored using acoustic neural de-noising algorithms.',
    content: `The National Archives of Audio Heritage announced the public release of an open-access digital treasury containing over 10,000 restored 78-RPM shellac and magnetic tape recordings of legendary classical vocalists from 1902 to 1968.

Utilizing specialized machine-learning filters trained on shellac surface scratch profiles, audio conservationists removed background tape hiss while preserving pristine vocal overtones and tanpura harmonic resonances.

Musicologists and conservatories worldwide have hailed the repository as a peerless cultural monument that democratizes classical masterclasses for aspiring vocalists across all geographic boundaries.`,
    category: 'entertainment',
    author: 'Pooja Kadam',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-16T13:40:00Z',
    readingTime: 3,
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80',
    tags: ['Music', 'Heritage', 'Culture', 'Art'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: false,
  },
  {
    id: 'demo-12',
    title: 'Digital Streaming Platforms Pivot Toward Curated Regional Masterpieces',
    slug: 'digital-streaming-platforms-pivot-toward-curated-regional-masterpieces',
    excerpt: 'Viewers turn away from formulaic multi-million dollar studio productions in favor of intimate, regionally grounded documentary and storytelling series.',
    content: `Audience analytics across major streaming services reveal that viewership for vernacular narrative cinema in Malayalam, Marathi, Tamil, and Bengali surged 86% over the preceding six months.

Executives acknowledge that universal audiences now prioritize storytelling authenticity, nuanced character depth, and local cultural roots over generic big-budget action spectacles. Several leading production houses have restructured development funds to greenlight grassroots scripts developed by regional writer collectives.`,
    category: 'entertainment',
    author: 'Aarav Deshmukh',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-14T11:20:00Z',
    readingTime: 3,
    imageUrl: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=1200&auto=format&fit=crop&q=80',
    tags: ['Streaming', 'Media', 'Entertainment'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: false,
  },

  // --- SPORTS ---
  {
    id: 'demo-13',
    title: 'India Wins Landmark World Test Championship Final with Dramatic Fifth-Day Defense',
    slug: 'india-wins-landmark-world-test-championship-final-with-dramatic-fifth-day-defense',
    excerpt: 'An unforgettable final-session spell of reverse swing seals a historic 48-run triumph at Lord’s before an ecstatic crowd.',
    content: `In an epic test match destined for the pantheon of cricketing lore, India clinched the ICC World Test Championship mace this afternoon at Lord’s Cricket Ground, defending 215 on a fractured day-five pitch.

With Australia cruising at 142 for 3 after lunch, the match swung dramatically when a reverse-swinging yorker shattered the middle stump. What followed was a devastating four-wicket burst in eighteen deliveries that sent the capacity pavilion into pandemonium.

The captain dedicated the silver mace to the squad’s relentless preparation and celebrated the fearless contributions of young debutants whose composure under pressure carried the nation through grueling overseas tours.`,
    category: 'sports',
    author: 'Kunal Shinde',
    authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-24T17:10:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200&auto=format&fit=crop&q=80',
    tags: ['Cricket', 'WTC', 'Team India', 'Lords'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: true,
  },
  {
    id: 'demo-14',
    title: 'Wrestling and Archery Academies in Western Maharashtra Produce National Champions',
    slug: 'wrestling-and-archery-academies-in-western-maharashtra-produce-national-champions',
    excerpt: 'Decentralized taluka training centers in Kolhapur, Sangli, and Satara sweep top honors at the National Youth Games.',
    content: `The historic mud talims of Kolhapur and modern Olympic archery camps in Satara delivered a masterclass at the 38th National Youth Games, claiming 22 gold medals across freestyle wrestling, recurve archery, and sprint athletics.

Coaches attributed this extraordinary resurgence to grassroots scientific nutrition programs and biomechanical video analysis implemented in collaboration with regional sports universities. Athletes from rural agrarian households are receiving world-class conditioning without needing to relocate permanently to distant capital academies.`,
    category: 'sports',
    author: 'Kunal Shinde',
    authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-21T07:45:00Z',
    readingTime: 3,
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&auto=format&fit=crop&q=80',
    tags: ['Wrestling', 'Archery', 'Youth Games', 'Athletics'],
    language: 'en',
    status: 'published',
    featured: false,
    trending: false,
  },
  {
    id: 'demo-15',
    title: 'Indian Grandmaster Prodigy Defeats World No. 1 in Rapid Chess Showdown',
    slug: 'indian-grandmaster-prodigy-defeats-world-no-1-in-rapid-chess-showdown',
    excerpt: 'A brilliant bishop sacrifice on move 28 catches the reigning champion off guard in a thrilling 42-move endgame demonstration.',
    content: `Sixteen-year-old Grandmaster Aniket Vaze stunned the chess world in Kolkata today, toppling the world number one in the penultimate round of the Tata Chess Rapid Invitational.

Playing black in a complex Sicilian Najdorf defense, Vaze declined a passive rook exchange to launch a daring queenside pawn assault. His subsequent piece sacrifice left commentators gasping and proved mathematically unstoppable under severe time pressure.

Grandmasters praised the teenager’s crystalline calculation and fearless psychological composure under the brightest competitive spotlight.`,
    category: 'sports',
    author: 'Neha Merchant',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-15T15:00:00Z',
    readingTime: 3,
    imageUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=1200&auto=format&fit=crop&q=80',
    tags: ['Chess', 'Grandmaster', 'Sports'],
    language: 'en',
    status: 'draft',
    featured: false,
    trending: false,
  },

  // --- MAHARASHTRA (Including 3 Marathi Articles for language filter) ---
  {
    id: 'demo-16',
    title: 'मुंबई-पुणे द्रुतगती महामार्गावर अत्याधुनिक हायपरलूप चाचणी प्रकल्पाला राज्य मंत्रिमंडळाची मंजुरी',
    slug: 'mumbai-pune-expressway-hyperloop-test-project-cabinet-approval',
    excerpt: 'मंत्रिमंडळाच्या बैठकीत मुंबई ते पुणे प्रवास अवघ्या २५ मिनिटांत करण्याचे उद्दिष्ट असलेल्या पर्यावरणपूरक सार्वजनिक वाहतूक प्रकल्पाला हिरवा कंदील मिळाला.',
    content: `महाराष्ट्र राज्य मंत्रिमंडळाने आजच्या बैठकीत मुंबई-पुणे कॉरिडॉरवर अत्याधुनिक शून्य-उत्सर्जन हायपरलूप वाहतूक तंत्रज्ञानाच्या प्राथमिक चाचणी मार्गाला अधिकृत मंजुरी दिली आहे. या प्रकल्पामुळे सध्या लागणारा ३ तासांचा प्रवास अवघ्या २५ ते ३० मिनिटांवर येण्याची शक्यता आहे.

मुख्यमंत्री कार्यालयाने दिलेल्या माहितीनुसार, पहिल्या टप्प्यात उर्से ते किवळे दरम्यान १५ किलोमीटरचा प्रायोगिक मार्ग उभारण्यात येईल. यासाठी संपूर्ण ऊर्जा सौर आणि पवन ऊर्जा प्रकल्पांमधून घेतली जाईल.

उद्योग क्षेत्रातील तज्ज्ञांनी या निर्णयाचे स्वागत करताना म्हटले आहे की, या ऐतिहासिक तंत्रज्ञानामुळे मुंबई आणि पुणे या दोन्ही आर्थिक केंद्रांमधील औद्योगिक समन्वय आणि रोजगार निर्मितीला अभूतपूर्व गती मिळेल.`,
    category: 'maharashtra',
    author: 'अमोल शिंदे',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-25T11:30:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1200&auto=format&fit=crop&q=80',
    tags: ['महाराष्ट्र', 'मुंबई', 'पुणे', 'पायाभूत सुविधा'],
    language: 'mr',
    status: 'published',
    featured: true,
    trending: true,
  },
  {
    id: 'demo-17',
    title: 'नाशिकच्या द्राक्ष बागायतदारांची जागतिक बाजारपेठेत मुसंडी: युरोप आणि आशियामध्ये विक्रमी निर्यात',
    slug: 'nashik-grape-growers-export-record-europe-asia',
    excerpt: 'सेंद्रिय शेती पद्धती आणि आधुनिक शीतसाखळी तंत्रज्ञानामुळे नाशिकच्या दर्जेदार द्राक्षांना यंदा आंतरराष्ट्रीय बाजारपेठेत सर्वोच्च दर मिळाला.',
    content: `नाशिक जिल्ह्यातील सह्याद्रीच्या कुशीत पिकणाऱ्या गोड द्राक्षांनी यंदा आंतरराष्ट्रीय बाजारपेठेत निर्यातीचा नवा विक्रम प्रस्थापित केला आहे. कृषी निर्यात विकास प्राधिकरणाच्या (APEDA) अहवालानुसार, यंदा युरोपियन युनियन, ब्रिटन आणि दक्षिण-पूर्व आशियाई देशांमध्ये १.८ लाख मेट्रिक टन द्राक्षांची यशस्वी निर्यात झाली.

स्थानिक शेतकरी उत्पादक कंपन्यांनी (FPOs) सामूहिक शीतसाखळी व्यवस्था आणि थेट कंटेनर वाहतूक प्रणाली विकसित केल्याने मध्यस्थांचे कमिशन वाचले असून शेतकऱ्यांच्या नफ्यात ३५ टक्क्यांची घसघशीत वाढ झाली आहे.

कृषी तज्ज्ञांच्या मते, जागतिक मानकांनुसार कीटकनाशकमुक्त सेंद्रिय प्रमाणीकरण केल्यामुळे महाराष्ट्रातील शेती उत्पादनांना जागतिक स्तरावर सर्वोच्च ब्रँड मूल्य प्राप्त होत आहे.`,
    category: 'maharashtra',
    author: 'सुवर्णा पाटील',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-22T10:00:00Z',
    readingTime: 3,
    imageUrl: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=1200&auto=format&fit=crop&q=80',
    tags: ['महाराष्ट्र', 'शेती', 'नाशिक', 'निर्यात'],
    language: 'mr',
    status: 'published',
    featured: false,
    trending: true,
  },
  {
    id: 'demo-18',
    title: 'छत्रपती शिवाजी महाराजांच्या गडकिल्ल्यांचे ऐतिहासिक संवर्धन: युनेस्को जागतिक वारसा प्रकल्पाला वेग',
    slug: 'chhatrapati-shivaji-maharaj-forts-unesco-world-heritage-conservation',
    excerpt: 'रायगड, राजगड आणि सिंधुदुर्गसह १२ ऐतिहासिक सागरी व गिरिदुर्गांच्या संवर्धनासाठी आंतरराष्ट्रीय पुरातत्त्व तज्ज्ञांच्या सहकार्याने विशेष मोहीम सुरू.',
    content: `महाराष्ट्राचे आराध्य दैवत छत्रपती शिवाजी महाराजांच्या दूरदृष्टीचे प्रतीक असलेल्या १२ ऐतिहासिक किल्ल्यांना युनेस्कोच्या जागतिक वारसा यादीत मानाचे स्थान मिळाल्यानंतर आता त्यांच्या शास्त्रीय संवर्धनाला वेग आला आहे.

पुरातत्त्व खाते आणि दुर्गप्रेमी संस्थांच्या संयुक्त विद्यमाने रायगड, सिंधुदुर्ग, विजयदुर्ग आणि प्रतापगड येथे प्राचीन स्थापत्यकलेचा सन्मान राखत चुना आणि काळ्या पाषाणाच्या मूळ घटकांचा वापर करून तटबंदी व बुरुजांची पुनर्बांधणी केली जात आहे.

या प्रकल्पामुळे जागतिक पर्यटनाला चालना मिळण्याबरोबरच भावी पिढ्यांना मराठा आरमाराचे आणि स्वराज्य स्थापनेचे ज्वलंत ऐतिहासिक मूल्य जवळून अभ्यासता येणार आहे.`,
    category: 'maharashtra',
    author: 'अमोल शिंदे',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    publishedAt: '2026-11-20T08:30:00Z',
    readingTime: 4,
    imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200&auto=format&fit=crop&q=80',
    tags: ['महाराष्ट्र', 'इतिहास', 'संस्कृती', 'किल्ले'],
    language: 'mr',
    status: 'published',
    featured: false,
    trending: false,
  },
];
