/** The fund's own words behind each label in funds.js: { fund: { label: [quote, page] } }. `node recheck.js` tests them.
 * for_<field> is the quote to show a founder in that field, when `fits` talks about the others. */
const EVIDENCE = {
 "Mango Capital": {
  "stages": [
   "Stage: pre-seed and seed",
   "https://www.mangocap.com/llms.txt"
  ],
  "fits": [
   "compute, storage, networking, database, messaging,\ndevops, monitoring, security and the common components that make up most applications",
   "https://www.mangocap.com/llms.txt"
  ],
  "wont": [
   "Consumer-only, med/biotech, crypto, hardware-heavy deep tech, part-time founders,\nand software targeting small medium businesses",
   "https://www.mangocap.com/llms.txt"
  ],
  "geo": [
   "global but typically US (68%), Europe (23%) and Israel (6%)",
   "https://www.mangocap.com/llms.txt"
  ]
 },
 "Baukunst": {
  "stages": [
   "We lead pre-seed rounds",
   "https://baukunst.co/investments"
  ],
  "lead": [
   "We lead pre-seed rounds out of our inaugural $100M fund",
   "https://baukunst.co/investments"
  ],
  "fits": [
   "Consumer hardware, manufacturing, AI/ML, B2B, B2C, marketplaces, AI + manufacturing, CAD, creator economy, electronics, CPG, deep tech",
   "https://www.baukunst.co/llms.txt"
  ],
  "wont": [
   "Clinical biotech, medical technology, blockchain, fintech, cannabis",
   "https://www.baukunst.co/llms.txt"
  ],
  "any": [
   "The fund is generalist, with a focus on design-minded technologists",
   "https://www.baukunst.co/llms.txt"
  ],
  "geo": [
   "We typically invest in US-based companies, occasionally in Europe",
   "https://www.baukunst.co/llms.txt"
  ]
 },
 "AIX Ventures": {
  "stages": [
   "Stage: PreSeed to Series A (early stage)",
   "https://www.aixventures.com/llms.txt"
  ],
  "lead": [
   "Leads rounds, and also partners with top seed-stage investors",
   "https://www.aixventures.com/llms.txt"
  ],
  "fits": [
   "Sectors: Consumer, Developer Tools & Data, Healthcare / Life Sciences, Manufacturing & Warehousing, and SaaS",
   "https://www.aixventures.com/llms.txt"
  ],
  "any": [
   "sector-agnostic with a focus on AI-first companies",
   "https://www.aixventures.com/llms.txt"
  ],
  "ai": [
   "The firm invests where AI is a core component of the product today",
   "https://www.aixventures.com/llms.txt"
  ]
 },
 "Root Ventures": {
  "stages": [
   "Root Ventures is a seed-stage venture capital firm",
   "https://www.root.vc/llms.txt"
  ],
  "lead": [
   "we specialize in leading initial funding",
   "https://root.vc/"
  ],
  "fits": [
   "Focus areas: deep tech, robotics, hardware, manufacturing, developer tools, machine learning, semiconductors, automation",
   "https://www.root.vc/llms.txt"
  ],
  "only": [
   "San Francisco-based deep tech seed fund",
   "https://root.vc/"
  ]
 },
 "Precursor Ventures": {
  "stages": [
   "We only invest at pre-seed and seed",
   "https://www.precursorvc.com/llms.txt"
  ],
  "lead": [
   "We are happy to lead rounds of $1M or less",
   "https://www.precursorvc.com/llms.txt"
  ],
  "fits": [
   "AgeTech, AgTech, AI Agents, AI Infrastructure",
   "https://www.precursorvc.com/llms.txt"
  ],
  "wont": [
   "We do not typically invest in biotech or life science companies",
   "https://www.precursorvc.com/llms.txt"
  ],
  "any": [
   "We are a generalist, sector-agnostic fund",
   "https://www.precursorvc.com/llms.txt"
  ],
  "geo": [
   "North America is our primary focus",
   "https://www.precursorvc.com/llms.txt"
  ],
  "fast": [
   "**Decision Process**: Fast",
   "https://www.precursorvc.com/llms.txt"
  ],
  "for_enterprise": [
   "AI-native companies, AI infrastructure, applied AI in healthcare, fintech, enterprise software, computer vision, and deeptech",
   "https://www.precursorvc.com/llms.txt"
  ],
  "for_health": [
   "AI-native companies, AI infrastructure, applied AI in healthcare, fintech, enterprise software, computer vision, and deeptech",
   "https://www.precursorvc.com/llms.txt"
  ],
  "for_fintech": [
   "we will invest globally in B2B and B2C fintech companies",
   "https://www.precursorvc.com/llms.txt"
  ],
  "for_consumer": [
   "Consumer Products, Content, Creator Economy",
   "https://www.precursorvc.com/llms.txt"
  ],
  "for_hardware": [
   "Government, Hardware",
   "https://www.precursorvc.com/llms.txt"
  ],
  "for_robotics": [
   "Restaurants, Retail, Robotics",
   "https://www.precursorvc.com/llms.txt"
  ]
 },
 "Alchemist": {
  "stages": [
   "We invest at pre-seed and seed",
   "https://www.alchemist.vc/faq"
  ],
  "fits": [
   "AI, deep tech, data and analytics, developer tools, IoT, health, sales and marketing, manufacturing, financial services and more",
   "https://www.alchemist.vc/faq"
  ],
  "any": [
   "We are sector agnostic",
   "https://www.alchemist.vc/faq"
  ],
  "geo": [
   "Our founders come from 60+ countries across the Americas, Europe, the Middle East, Africa and Asia",
   "https://www.alchemist.vc/faq"
  ],
  "for_enterprise": [
   "building the next generation of enterprise infrastructure and technology",
   "https://www.alchemist.vc/faq"
  ]
 },
 "Homebrew": {
  "stages": [
   "90% of what we do is pre-seed/seed investments",
   "https://www.homebrew.co"
  ],
  "geo": [
   "Your startup is located in North or South America",
   "https://www.homebrew.co"
  ],
  "seek": [
   "You also have a chip on your shoulder to solve a problem you know intimately",
   "https://www.homebrew.co"
  ]
 },
 "Haystack": {
  "lead": [
   "can lead or participate",
   "https://haystack.vc/"
  ],
  "seek": [
   "Backing outlier founders at the earliest stages",
   "https://www.haystack.vc"
  ],
  "any": [
   "We don’t actively seek out themes or sectors",
   "https://haystack.vc/portfolio"
  ],
  "fits": [
   "Consumer & Commerce | Intelligent Software & Services | Vertical & Industry Software | Hardware & Frontier Technology | Developer Tools, Infrastructure, Security | Healthcare & Life Sciences",
   "https://haystack.vc/portfolio"
  ],
  "stages": [
   "always prior to the Series A",
   "https://haystack.vc/about-us"
  ]
 },
 "Afore Capital": {
  "stages": [
   "We don’t just say we invest Pre-Seed",
   "https://www.afore.vc"
  ],
  "seek": [
   "We look for what can go right",
   "https://www.afore.vc"
  ]
 },
 "Bee Partners": {
  "stages": [
   "We invest at pre-seed",
   "https://beepartners.vc/"
  ],
  "fits": [
   "A future where enterprises can hire and manage AI agents with full visibility and control",
   "https://beepartners.vc/what-we-believe"
  ],
  "for_hardware": [
   "A future where hardware takes months, not years, to design, prototype, and manufacture at scale",
   "https://beepartners.vc/what-we-believe"
  ],
  "for_robotics": [
   "A future where hardware takes months, not years, to design, prototype, and manufacture at scale",
   "https://beepartners.vc/what-we-believe"
  ]
 },
 "Framework Ventures": {
  "lead": [
   "high-conviction investors who lead early-stage rounds",
   "https://www.framework.ventures"
  ],
  "fits": [
   "one of the first venture capital firms in the digital asset space",
   "https://www.framework.ventures/about-us"
  ],
  "for_robotics": [
   "other emerging technologies, including AI, physical AI and robotics, fintech, and more",
   "https://www.framework.ventures/about-us"
  ],
  "for_aiinfra": [
   "other emerging technologies, including AI, physical AI and robotics, fintech, and more",
   "https://www.framework.ventures/about-us"
  ],
  "for_fintech": [
   "other emerging technologies, including AI, physical AI and robotics, fintech, and more",
   "https://www.framework.ventures/about-us"
  ]
 },
 "Javelin Venture Partners": {
  "stages": [
   "late Seed and early Series A rounds",
   "https://www.javelinvp.com"
  ],
  "seek": [
   "We focus on unique ideas, people and business models",
   "https://www.javelinvp.com"
  ],
  "fits": [
   "AI | SaaS | Digital Health | Consumer Internet | FinTech | Infrastructure | PropTech | Gaming",
   "https://www.javelinvp.com/companies"
  ],
  "for_aiinfra": [
   "AI Infrastructure",
   "https://www.javelinvp.com"
  ]
 },
 "NextGen Venture Partners": {
  "stages": [
   "Pre-Seed & Seed Stage Investments",
   "https://nextgenvp.com/"
  ],
  "lead": [
   "We hustle to lead early-stage investments",
   "https://nextgenvp.com/"
  ],
  "fits": [
   "B2B startups targeting SaaS, Healthtech, Fintech, Data, Robotics",
   "https://nextgenvp.com/"
  ],
  "geo": [
   "For US-based seed stage companies",
   "https://nextgenvp.com/"
  ]
 },
 "Core Innovation Capital": {
  "stages": [
   "$500K to $5M across pre-seed, seed, and series A",
   "https://www.corevc.com"
  ],
  "lead": [
   "We write $500K to $5M lead checks",
   "https://www.corevc.com"
  ],
  "fits": [
   "Expanding financial access, ownership, and upward mobility for Americans",
   "https://www.corevc.com"
  ],
  "fast": [
   "Pitch us in 5 minutes, hear back in 24 hours",
   "https://www.corevc.com"
  ],
  "for_health": [
   "Extending healthy lifespans through accessible and preventative healthcare",
   "https://www.corevc.com"
  ]
 },
 "Better Tomorrow Ventures": {
  "stages": [
   "Our sweet spot is at the pre-seed/seed",
   "https://btv.vc/"
  ],
  "lead": [
   "when we can lead a round",
   "https://btv.vc/"
  ],
  "seek": [
   "We invest in exceptional teams we’re excited to work with over decades",
   "https://www.btv.vc"
  ],
  "fits": [
   "early-stage, fintech-focused fund",
   "https://better-tomorrow-ventures.ghost.io/what-were-thinking-about-excerpt-from-btv-lp-update/"
  ]
 },
 "Weekend Fund": {
  "fits": [
   "from weird consumer to boring B2B",
   "https://weekend.fund/"
  ],
  "any": [
   "from weird consumer to boring B2B",
   "https://weekend.fund/"
  ],
  "geo": [
   "early-stage startups around the world",
   "https://weekend.fund/"
  ]
 },
 "Schematic Ventures": {
  "stages": [
   "Schematic leads pre-seed and seed rounds",
   "https://www.schematicventures.com"
  ],
  "lead": [
   "Schematic leads pre-seed and seed rounds",
   "https://www.schematicventures.com"
  ],
  "fits": [
   "Supply chain & manufacturing technology and software infrastructure",
   "https://www.schematicventures.com"
  ],
  "geo": [
   "Teams that are based in the US or Canada",
   "https://www.schematicventures.com"
  ]
 },
 "Mischief": {
  "lead": [
   "We lead rounds and have a meaningful stake",
   "https://mischief.vc/"
  ],
  "any": [
   "We are generalists",
   "https://mischief.vc/"
  ]
 },
 "Wayfinder Ventures": {
  "stages": [
   "We invest early – pre-seed and seed rounds",
   "https://www.wayfinder.com/about"
  ],
  "fits": [
   "Finance | Enterprise Software | B2B AI | Manufacturing Technology | Robotics",
   "https://www.wayfinder.com/about"
  ]
 },
 "Coelius Capital": {
  "fits": [
   "We generally invest in B2B or B2B2C companies",
   "https://coelius.vc/"
  ]
 },
 "Heavybit": {
  "stages": [
   "Pre-seed to Series A",
   "https://www.heavybit.com/about"
  ],
  "lead": [
   "We prefer to lead or co-lead the Pre-Seed and Seed rounds we invest in",
   "https://www.heavybit.com/faq"
  ],
  "fits": [
   "We invest in traditional software tools for engineering teams, AI, cloud-native infrastructure, open source, DevOps, and DevSecOps",
   "https://www.heavybit.com/faq"
  ],
  "only": [
   "Heavybit is the leading fund for developer and enterprise startups",
   "https://www.heavybit.com"
  ]
 },
 "Sugar Capital": {
  "stages": [
   "SEED-STAGE CAPITAL FOR CONSUMER AND COMMERCE",
   "https://www.sugarcap.com"
  ],
  "fits": [
   "SEED-STAGE CAPITAL FOR CONSUMER AND COMMERCE",
   "https://www.sugarcap.com"
  ],
  "only": [
   "SEED-STAGE CAPITAL FOR CONSUMER AND COMMERCE",
   "https://www.sugarcap.com"
  ]
 },
 "Propel": {
  "fits": [
   "from financial services to the frontier of AI, energy, compute, and emerging markets",
   "https://propel.vc/"
  ],
  "geo": [
   "U.S. first; also Brazil, Mexico, Colombia, Chile, Argentina, India, and Israel",
   "https://www.propel.vc/llms.txt"
  ]
 },
 "Volt Capital": {
  "stages": [
   "Volt Capital invests at the pre-seed and seed stages",
   "https://www.volt.capital/faqs-and-info"
  ],
  "fits": [
   "The machine economy includes marketplaces and the financial rails powering agents and physical AI",
   "https://www.volt.capital/faqs-and-info"
  ]
 },
 "Octave": {
  "lead": [
   "we can lead if your round needs one",
   "https://www.octave.fund"
  ],
  "fits": [
   "Enterprise data | dev tools, infra, and AI",
   "https://www.octave.fund"
  ],
  "only": [
   "An early stage fund focused on AI, data infrastructure and privacy",
   "https://www.octave.fund"
  ]
 },
 "Vela Partners": {
  "stages": [
   "from inception through Series A",
   "https://vela.partners/"
  ],
  "fits": [
   "AI-native infrastructure and data | Picks and shovels for the people digging",
   "https://vela.partners/"
  ],
  "ai": [
   "Vela has invested only in AI since it was founded in 2017",
   "https://vela.partners/"
  ],
  "fast": [
   "soft commits in 2 to 7 days",
   "https://vela.partners/"
  ]
 },
 "Canonical": {
  "stages": [
   "typically writes $1M first checks at pre-seed",
   "https://www.canonical.cc/faqs"
  ],
  "lead": [
   "Canonical prefers to lead",
   "https://www.canonical.cc/faqs"
  ],
  "fits": [
   "Compute and data infrastructure",
   "https://www.canonical.cc/faqs"
  ],
  "only": [
   "invests in frontier infrastructure powering a post-AGI world",
   "https://www.canonical.cc/faqs"
  ],
  "geo": [
   "Canonical invests globally and is geography-agnostic",
   "https://www.canonical.cc/faqs"
  ],
  "for_robotics": [
   "compute, data, agents, cryptographic coordination, robotics, silicon, quantum computing",
   "https://www.canonical.cc/faqs"
  ],
  "for_hardware": [
   "compute, data, agents, cryptographic coordination, robotics, silicon, quantum computing",
   "https://www.canonical.cc/faqs"
  ]
 },
 "PWV": {
  "stages": [
   "Pre-Seed through Series A",
   "https://pwv.com/about/"
  ],
  "fits": [
   "Platforms, tools, and infrastructure that use code, models, and data to turn frontier science and engineering into near‑term products",
   "https://pwv.com/about/"
  ]
 },
 "Founders, Inc.": {
  "fits": [
   "Robotics, Aerospace, AI Models & Infra, Hardware, Energy, Advanced Manufacturing, Biosciences, and other Frontier tech",
   "https://f.inc/about"
  ],
  "geo": [
   "International founders can absolutely apply",
   "https://f.inc/about"
  ]
 },
 "Ubiquity Ventures": {
  "stages": [
   "Pre-seed and seed stage",
   "https://www.ubiquity.vc"
  ],
  "lead": [
   "$1M–$3M lead or co-lead checks",
   "https://www.ubiquity.vc"
  ],
  "fits": [
   "from agri-tech and robotics to space, healthcare, and climate tech",
   "https://www.ubiquity.vc"
  ],
  "fast": [
   "We usually answer within 24 hours.",
   "https://www.ubiquity.vc/contact"
  ]
 },
 "Vertex Ventures US": {
  "stages": [
   "anywhere from the inception stage to Series A",
   "https://www.vvus.com/faq/"
  ],
  "lead": [
   "Lead or Co-lead Seed & Series A",
   "https://www.vvus.com"
  ],
  "fits": [
   "We invest broadly in enterprise software",
   "https://www.vvus.com/faq/"
  ],
  "wont": [
   "We do not invest in companies building consumer products/services, nor do we invest in anything related to cryptocurrency",
   "https://www.vvus.com/faq/"
  ],
  "for_aiinfra": [
   "founders building infrastructure and SaaS companies",
   "https://www.vvus.com"
  ],
  "for_devtools": [
   "founders building infrastructure and SaaS companies",
   "https://www.vvus.com"
  ]
 },
 "S28 Capital": {
  "stages": [
   "We typically end up leading or co-leading a Seed round.",
   "https://www.S28capital.com/about"
  ],
  "lead": [
   "We typically end up leading or co-leading a Seed round.",
   "https://www.S28capital.com/about"
  ],
  "fits": [
   "Our main focus as a firm is investing in software and technology B2B businesses.",
   "https://www.S28capital.com/about"
  ],
  "geo": [
   "we’ve also invested in Waterloo, Toronto, Los Angeles, New York, Israel, Asia, UK, France, and Turkey",
   "https://www.S28capital.com/about"
  ],
  "for_devtools": [
   "product-driven applications, developer tools, and infrastructure stack such as data & security",
   "https://www.S28capital.com/about"
  ]
 },
 "Amity Ventures": {
  "stages": [
   "pre-seed · seed",
   "https://www.amity.vc"
  ],
  "lead": [
   "We lead rounds at the earliest stages",
   "https://www.amity.vc"
  ]
 },
 "Pebblebed": {
  "stages": [
   "pre-seed and seed-stage venture capital firm",
   "https://www.pebblebed.com"
  ],
  "lead": [
   "We lead rounds for technical founders",
   "https://www.pebblebed.com"
  ],
  "seek": [
   "We back people solving technically rigorous problems",
   "https://www.pebblebed.com"
  ]
 },
 "Valley Capital Partners": {
  "stages": [
   "Stage Pre-seed to Series A",
   "https://www.valleycapital.vc"
  ],
  "lead": [
   "we lead or co-lead the pre-seed or seed",
   "https://www.valleycapital.vc"
  ],
  "fits": [
   "Enterprise, security and AI infrastructure",
   "https://www.valleycapital.vc"
  ],
  "only": [
   "Focus Enterprise, security and AI infrastructure",
   "https://www.valleycapital.vc"
  ],
  "geo": [
   "Where United States and Israel",
   "https://www.valleycapital.vc"
  ]
 },
 "Conviction": {
  "stages": [
   "AI Seed and Series A Venture Fund",
   "https://www.conviction.com"
  ],
  "fits": [
   "AI Seed and Series A Venture Fund",
   "https://www.conviction.com"
  ],
  "ai": [
   "AI Seed and Series A Venture Fund",
   "https://www.conviction.com"
  ]
 },
 "Crosslink Capital": {
  "stages": [
   "Seed + Series A",
   "https://www.crosslinkcapital.com"
  ],
  "fits": [
   "across highly dynamic enterprise and consumer sectors",
   "https://www.crosslinkcapital.com"
  ],
  "geo": [
   "Investments Across North America",
   "https://www.crosslinkcapital.com"
  ]
 },
 "Vertical Venture Partners": {
  "stages": [
   "Pre-seed through Series A.",
   "https://www.vvp.vc/how-we-invest"
  ],
  "lead": [
   "we lead or co-lead",
   "https://www.vvp.vc/how-we-invest"
  ],
  "fits": [
   "We invest in companies built for a specific vertical industry from day one",
   "https://www.vvp.vc/how-we-invest"
  ],
  "wont": [
   "We don't invest in consumer businesses.",
   "https://www.vvp.vc/how-we-invest"
  ],
  "niche": [
   "investing exclusively in vertical industries since 2014",
   "https://www.vvp.vc"
  ]
 },
 "Infinity Ventures": {
  "stages": [
   "Stage: Pre-Seed through Series A",
   "https://www.infinityvc.capital"
  ],
  "fits": [
   "Sector focus: B2B Fintech & Commerce Enablement",
   "https://www.infinityvc.capital"
  ],
  "only": [
   "Our approach is grounded in our deep sector focus",
   "https://www.infinityvc.capital"
  ],
  "geo": [
   "Reach: Global",
   "https://www.infinityvc.capital"
  ]
 },
 "Acrew Capital": {
  "stages": [
   "Early Seed - Series A",
   "https://www.acrewcapital.com"
  ],
  "lead": [
   "Check size $1-15 MM Lead / Co-Lead",
   "https://www.acrewcapital.com"
  ],
  "fits": [
   "Lauren leads the fintech thesis area at Acrew",
   "https://www.acrewcapital.com/team"
  ],
  "for_health": [
   "She leads investments across Health and Fintech",
   "https://www.acrewcapital.com/team"
  ]
 },
 "Uncork Capital": {
  "stages": [
   "Uncork has focused on one stage: seed",
   "https://www.uncorkcapital.com/approach"
  ],
  "lead": [
   "often leading seed rounds",
   "https://www.uncorkcapital.com/approach"
  ],
  "fits": [
   "Frontier Tech/Hardware | Breakthroughs in space, robotics, silicon, and hardware",
   "https://www.uncorkcapital.com/approach"
  ],
  "ai": [
   "We invest early in the AI-native companies",
   "https://www.uncorkcapital.com"
  ],
  "for_devtools": [
   "AI-powered tools and infrastructure that make software teams more effective",
   "https://www.uncorkcapital.com/approach"
  ],
  "for_aiinfra": [
   "AI-powered tools and infrastructure that make software teams more effective",
   "https://www.uncorkcapital.com/approach"
  ],
  "for_consumer": [
   "AI-native products and platforms that reshape everyday life",
   "https://www.uncorkcapital.com/approach"
  ],
  "for_enterprise": [
   "We invest in companies using AI and emerging technologies to create leverage, unlock scale",
   "https://www.uncorkcapital.com/approach"
  ]
 },
 "Counterpart Ventures": {
  "lead": [
   "We are not afraid to price and lead deals",
   "https://www.counterpart.vc/about-us"
  ],
  "fits": [
   "investing in early-stage enterprise AI and industrial tech",
   "https://www.counterpart.vc/about-us"
  ]
 },
 "Aligned Partners": {
  "stages": [
   "We invest primarily in Series A opportunities",
   "https://www.alignedvc.com/investment-criteria"
  ],
  "lead": [
   "we usually serve as the lead investor",
   "https://www.alignedvc.com/investment-criteria"
  ],
  "fits": [
   "mobile- and cloud-delivered software and services that are oriented toward the enterprise",
   "https://www.alignedvc.com/investment-criteria"
  ],
  "wont": [
   "We do not invest in consumer-oriented products or services",
   "https://www.alignedvc.com/investment-criteria"
  ],
  "only": [
   "Our investment practice focuses on mobile- and cloud-delivered software and services that are oriented toward the enterprise",
   "https://www.alignedvc.com/investment-criteria"
  ],
  "geo": [
   "must be domiciled in the United States",
   "https://www.alignedvc.com/investment-criteria"
  ]
 },
 "Scribble Ventures": {
  "stages": [
   "We invest in Pre-seed and Seed companies.",
   "https://www.scribble.vc"
  ],
  "fits": [
   "We’re focused on AI native companies.",
   "https://www.scribble.vc"
  ],
  "ai": [
   "We’re focused on AI native companies.",
   "https://www.scribble.vc"
  ],
  "fast": [
   "We typically make investment decisions within 1-2 weeks, following the first meeting.",
   "https://www.scribble.vc"
  ]
 },
 "Necessary Ventures": {
  "stages": [
   "We lead $1-2M pre-seeds and also invest non-lead from pre-seed to pre-IPO",
   "https://www.necessary.vc"
  ],
  "lead": [
   "We lead $1-2M pre-seed rounds",
   "https://www.necessary.vc"
  ],
  "fits": [
   "deep tech, hard tech, and AI companies tackling fundamental challenges across healthcare, reindustrialization, climate, financial services",
   "https://www.necessary.vc"
  ]
 },
 "Kearny Jackson": {
  "stages": [
   "We invest in seed-stage technology companies",
   "https://www.kearnyjackson.com/about"
  ],
  "fits": [
   "B2B companies with a focus on SaaS, infrastructure, fintech infrastructure, and enterprise tooling",
   "https://www.kearnyjackson.com/about"
  ]
 },
 "Flex Capital": {
  "stages": [
   "Stage Seed",
   "https://www.flexcapital.com/about"
  ]
 },
 "GoAhead Ventures": {
  "stages": [
   "Our investment focus is pre-seed and seed stage companies.",
   "https://www.goaheadvc.com"
  ],
  "lead": [
   "able to lead, co-lead, or follow",
   "https://www.goaheadvc.com"
  ],
  "any": [
   "ALL technology sectors and ALL geographies.",
   "https://www.goaheadvc.com"
  ],
  "geo": [
   "ALL technology sectors and ALL geographies.",
   "https://www.goaheadvc.com"
  ],
  "fast": [
   "From this pitch to an ultimate decision we keep our process to ~6 days.",
   "https://www.goaheadvc.com"
  ]
 },
 "Boost VC": {
  "stages": [
   "We Lead Pre-Seed Rounds",
   "https://www.boost.vc"
  ],
  "lead": [
   "We invest $500k to lead or co-lead pre-seed rounds",
   "https://www.boost.vc/faq"
  ],
  "fits": [
   "such as robotics, AI, bio, health, materials, space tech, computing, crypto, ocean tech, AR/VR",
   "https://www.boost.vc/faq"
  ],
  "geo": [
   "yes, we invest globally",
   "https://www.boost.vc/faq"
  ]
 },
 "Euclid Ventures": {
  "stages": [
   "We lead and co-lead inception-stage and pre-seed rounds.",
   "https://www.euclid.vc/faq"
  ],
  "lead": [
   "We lead and co-lead inception-stage and pre-seed rounds.",
   "https://www.euclid.vc/faq"
  ],
  "fits": [
   "Euclid is conviction capital for Vertical AI founders.",
   "https://www.euclid.vc/faq"
  ],
  "ai": [
   "Euclid is conviction capital for Vertical AI founders.",
   "https://www.euclid.vc/faq"
  ],
  "geo": [
   "Geography North America",
   "https://www.euclid.vc/faq"
  ]
 },
 "Restive": {
  "stages": [
   "We invest primarily in Pre-Seed and Seed rounds",
   "https://www.restive.com/faqs"
  ],
  "lead": [
   "we are comfortable leading or co-leading rounds",
   "https://www.restive.com/faqs"
  ],
  "fits": [
   "Restive invests in the best early-stage fintech companies",
   "https://www.restive.com/approach"
  ],
  "only": [
   "Because we are sector-specialists",
   "https://www.restive.com/faqs"
  ]
 },
 "TSVC": {
  "stages": [
   "We invest $1–3M at pre-seed and seed",
   "https://www.tsvcap.com/apply/"
  ],
  "fits": [
   "Healthcare AI & TechBio",
   "https://www.tsvcap.com"
  ],
  "for_hardware": [
   "AI hardware infrastructure",
   "https://www.tsvcap.com"
  ],
  "for_robotics": [
   "AI automation systems · Robotics",
   "https://www.tsvcap.com"
  ]
 },
 "R-Squared Ventures": {
  "stages": [
   "Stage Pre-Seed and Seed",
   "https://www.r2vc.com"
  ],
  "fits": [
   "Vertical AI | Data infrastructure | Fintech | Digital health | Proptech | Insurance | Legal | Tax | Privacy and compliance | Frontier technology | Deep tech | Physical AI | Defense",
   "https://www.r2vc.com"
  ],
  "geo": [
   "Geo US and Israel",
   "https://www.r2vc.com"
  ]
 },
 "Sierra Ventures": {
  "stages": [
   "Sierra Ventures invests from inception to Series A",
   "https://www.sierraventures.com/about?hsLang=en"
  ],
  "fits": [
   "AI Infrastructure, Vertical AI, Physical AI, and Frontier & Deep Tech",
   "https://www.sierraventures.com/about?hsLang=en"
  ]
 },
 "South Park Commons": {
  "stages": [
   "partner further with us as pre-seed or seed investors",
   "https://www.southparkcommons.com/faq"
  ],
  "seek": [
   "We look for collaborators who are highly creative",
   "https://www.southparkcommons.com/apply"
  ],
  "fits": [
   "Consumer | Crypto | Deep Tech | Enterprise | Fintech | Frontier AI | Healthcare & Bio | Infrastructure | Security",
   "https://www.southparkcommons.com/companies"
  ]
 },
 "Hustle Fund": {
  "stages": [
   "our initial investments are at the pre-seed stage",
   "https://www.hustlefund.vc/faq"
  ],
  "fits": [
   "We invest 28% in fintech, 10% in healthtech, 5% in hardware, 37% in business software",
   "https://www.hustlefund.vc/faq"
  ],
  "wont": [
   "We do not invest in pharmaceutical or medical device companies",
   "https://www.hustlefund.vc/faq"
  ],
  "any": [
   "we are category and sector agnostic",
   "https://www.hustlefund.vc/faq"
  ],
  "geo": [
   "We have invested in all 6 continents",
   "https://www.hustlefund.vc/faq"
  ],
  "fast": [
   "receive a response from us between 24 and 48 hours after having a call with us",
   "https://www.hustlefund.vc/faq"
  ]
 },
 "Lattice": {
  "stages": [
   "from pre-seed to Series A",
   "https://www.lattice.fund"
  ],
  "fits": [
   "infrastructure, networks, and applications that expand access to money, markets, and other resources",
   "https://www.lattice.fund"
  ],
  "geo": [
   "We invest in non-consensus companies globally",
   "https://www.lattice.fund"
  ]
 },
 "Footwork": {
  "stages": [
   "We lead and co-lead Series A and Seed rounds",
   "https://www.footwork.vc"
  ],
  "lead": [
   "We lead and co-lead Series A and Seed rounds",
   "https://www.footwork.vc"
  ],
  "fits": [
   "We focus on consumer technology and the consumerization of enterprise technology",
   "https://www.footwork.vc"
  ]
 },
 "InvestInData": {
  "stages": [
   "Pre-Seed–Series B rounds of data and AI companies",
   "https://www.investindata.ai"
  ],
  "fits": [
   "backing the next generation of enterprise AI companies",
   "https://www.investindata.ai"
  ],
  "only": [
   "rounds of data and AI companies",
   "https://www.investindata.ai"
  ]
 },
 "Todd & Rahul Capital": {
  "stages": [
   "Pre-seed through Series A",
   "https://www.toddandrahulcapital.com/"
  ]
 },
 "The General Partnership": {
  "stages": [
   "We typically lead pre-seed and seed rounds",
   "https://www.thegp.com/about"
  ],
  "lead": [
   "We typically lead pre-seed and seed rounds",
   "https://www.thegp.com/about"
  ]
 },
 "Autotech Ventures": {
  "stages": [
   "We invest globally in pre-seed through Series B startups",
   "https://www.autotechvc.com/philosophy"
  ],
  "lead": [
   "as a lead or follow-on investor",
   "https://www.autotechvc.com"
  ],
  "fits": [
   "deep-tech, autonomous, AI, and semiconductors, and business model innovations in marketplaces, fintech and SaaS",
   "https://www.autotechvc.com"
  ],
  "only": [
   "with a sector-specific focus on ground transportation and industrials",
   "https://www.autotechvc.com/philosophy"
  ],
  "geo": [
   "we invest globally",
   "https://www.autotechvc.com"
  ],
  "niche": [
   "solving ground transport challenges",
   "https://www.autotechvc.com"
  ]
 },
 "Magnetic Ventures": {
  "stages": [
   "Our ideal entry point is Seed financing or Series A.",
   "https://www.magneticvc.com/about/"
  ],
  "fits": [
   "accelerating healthcare innovation through deep-tech biotech investments",
   "https://www.magneticvc.com"
  ],
  "only": [
   "Companies at the interface of deep tech and life sciences",
   "https://www.magneticvc.com/about/"
  ],
  "geo": [
   "We invest primarily in North America and Europe, and are open to other regions.",
   "https://www.magneticvc.com/about/"
  ]
 },
 "Julian Capital": {
  "stages": [
   "Pre-seed and seed startups throughout the US and Canada are welcome",
   "https://www.julian.capital"
  ],
  "fits": [
   "Robotics | Chips | Energy | Medtech | Climate | Chemicals | Materials | Transportation | Manufacturing | Bio | Space | Agriculture",
   "https://www.julian.capital"
  ],
  "wont": [
   "We only invest in companies making something physical (AI software doesn't count)",
   "https://www.julian.capital"
  ],
  "only": [
   "We only invest in companies making something physical",
   "https://www.julian.capital"
  ],
  "geo": [
   "throughout the US and Canada",
   "https://www.julian.capital"
  ],
  "fast": [
   "We decide in 7–14 days",
   "https://www.julian.capital"
  ]
 },
 "Electric Capital": {
  "stages": [
   "Stage Preseed–Series A",
   "https://www.electriccapital.com"
  ],
  "fits": [
   "We partner with founders who focus on artificial intelligence, cryptography, fintech, healthcare",
   "https://www.electriccapital.com"
  ]
 },
 "Grit Ventures": {
  "stages": [
   "We lead Lab, Pre-Seed and Seed Rounds and Series-A on an exception basis",
   "https://www.gritventures.com/about"
  ],
  "lead": [
   "We lead Lab, Pre-Seed and Seed Rounds",
   "https://www.gritventures.com/about"
  ],
  "fits": [
   "early-stage deep technology infrastructure fund focused on AI, Robotics and Advanced Energy",
   "https://www.gritventures.com/about"
  ],
  "only": [
   "early-stage deep technology infrastructure fund focused on AI, Robotics and Advanced Energy",
   "https://www.gritventures.com/about"
  ],
  "geo": [
   "growing and under capitalized hubs of emerging innovation across America",
   "https://www.gritventures.com/about"
  ]
 },
 "Foreground Capital": {
  "stages": [
   "Our sweet spot is Seed and Series A",
   "https://foreground.vc/contact/"
  ],
  "lead": [
   "excited to lead or co-lead Seed and Series A rounds",
   "https://foreground.vc/contact/"
  ],
  "fits": [
   "biopharma, devices, diagnostics, digital health, tech-enabled services, and consumer health",
   "https://foreground.vc/contact/"
  ],
  "only": [
   "one of the world’s largest dedicated women’s health portfolio",
   "https://foreground.vc/contact/"
  ],
  "geo": [
   "we do require a near-term focus on the U.S. market",
   "https://foreground.vc/contact/"
  ],
  "niche": [
   "one of the world’s largest dedicated women’s health portfolio",
   "https://foreground.vc/contact/"
  ]
 },
 "Refactor": {
  "stages": [
   "seed stage hard tech startups",
   "https://www.refactor.com"
  ],
  "fits": [
   "aerospace, energy, bio, health, nuclear, defense, advanced manufacturing, and critical materials",
   "https://www.refactor.com"
  ],
  "only": [
   "Refactor is a seed-stage hard tech venture firm",
   "https://www.refactor.com"
  ],
  "geo": [
   "hard tech startups across the US",
   "https://www.refactor.com"
  ]
 },
 "Wireframe Ventures": {
  "stages": [
   "We invest early, at Seed or Pre-seed.",
   "https://wireframevc.com/about"
  ],
  "lead": [
   "we can either lead or join a high-quality syndicate",
   "https://wireframevc.com/about"
  ],
  "fits": [
   "working in climate, bio, or health",
   "https://www.wireframevc.com/general/contact-us"
  ]
 },
 "Dream Machine": {
  "stages": [
   "Typical entry: pre-seed and seed",
   "https://www.dreammachine.vc"
  ],
  "fits": [
   "an opportunistic seed fund for consumer and frontier technology",
   "https://www.dreammachine.vc"
  ]
 },
 "Cake Ventures": {
  "stages": [
   "We invest in pre-seed and Seed stage companies.",
   "https://www.cake.vc/about"
  ],
  "fits": [
   "We invest in consumer businesses and the B2B and enterprise companies",
   "https://www.cake.vc/about"
  ],
  "geo": [
   "We invest in North America.",
   "https://www.cake.vc/about"
  ]
 },
 "Cleo Capital": {
  "fits": [
   "future of income, complicated consumer and decentralized enterprise",
   "https://www.cleocap.com"
  ],
  "any": [
   "Cleo Capital is a generalist venture capital fund",
   "https://www.cleocap.com"
  ]
 },
 "Side Door Ventures": {
  "fits": [
   "software, life sciences, space, frontier tech, blockchain, gaming, and financial services",
   "https://www.sidedoorventures.co"
  ],
  "any": [
   "We’re sector-agnostic",
   "https://www.sidedoorventures.co"
  ],
  "geo": [
   "we're geography agnostic",
   "https://www.sidedoorventures.co/faq"
  ],
  "fast": [
   "we average 12 days to make a final decision",
   "https://www.sidedoorventures.co/faq"
  ]
 },
 "Manresa Ventures": {
  "lead": [
   "we will be the lead investor or co-lead for the round",
   "https://www.manresaventures.com"
  ],
  "fits": [
   "FinTech, payments, small biz formation, e-comm enablement and data, privacy, identity and fraud mitigation",
   "https://www.manresaventures.com"
  ],
  "geo": [
   "we will only invest in products targeted at the US market",
   "https://www.manresaventures.com"
  ],
  "for_enterprise": [
   "We love consumer applications, enterprise software and new financial infrastructure",
   "https://www.manresaventures.com"
  ],
  "for_consumer": [
   "We love consumer applications, enterprise software and new financial infrastructure",
   "https://www.manresaventures.com"
  ]
 },
 "Dragonfly": {
  "stages": [
   "We invest across stages, from seed to Series B and beyond.",
   "https://www.dragonfly.xyz"
  ],
  "geo": [
   "we invest globally",
   "https://www.dragonfly.xyz"
  ],
  "fits": [
   "We back researchers and builders reinventing money and markets",
   "https://www.dragonfly.xyz"
  ]
 },
 "Clear Ventures": {
  "stages": [
   "Clear provides early seed capital",
   "https://clear.ventures/approach/"
  ],
  "fits": [
   "artificial intelligence, performance IT infrastructure, enterprise software, semiconductors, information security",
   "https://clear.ventures/approach/"
  ],
  "geo": [
   "active in investments on the East Coast as well as in Israel, Europe, and India",
   "https://www.clear.ventures/approach/"
  ]
 },
 "Right Side Capital": {
  "stages": [
   "RSCM can lead Pre-VC and Pre-Seed rounds.",
   "https://www.rightsidecapital.com/faq"
  ],
  "lead": [
   "RSCM can lead Pre-VC and Pre-Seed rounds.",
   "https://www.rightsidecapital.com/faq"
  ],
  "fits": [
   "Target markets: Large Enterprise, B2B (high or low price point), B2C with strong engagement metrics",
   "https://www.rightsidecapital.com/faq"
  ],
  "wont": [
   "A primary business model is crypto mining, issuing tokens, or minting NFTs",
   "https://www.rightsidecapital.com/submit"
  ],
  "any": [
   "We don't have thesis-driven sector mandates.",
   "https://www.rightsidecapital.com/faq"
  ],
  "geo": [
   "RSCM invests in US and Canadian founders.",
   "https://www.rightsidecapital.com/faq"
  ]
 },
 "Forerunner Ventures": {
  "stages": [
   "At Seed and Series A, we most often lead or co-lead",
   "https://www.forerunnerventures.com/faq.html"
  ],
  "lead": [
   "At Seed and Series A, we most often lead or co-lead",
   "https://www.forerunnerventures.com/faq.html"
  ],
  "fits": [
   "consumer applications where the human relationship is the product, and AI-native infrastructure",
   "https://www.forerunnerventures.com/faq.html"
  ]
 },
 "Marketplace Capital": {
  "stages": [
   "we primarily invest at the Pre-Seed and Seed stages",
   "https://www.obsessedwithmarketplaces.com"
  ],
  "fits": [
   "focused exclusively on marketplaces and network-effect businesses",
   "https://www.obsessedwithmarketplaces.com"
  ],
  "only": [
   "focused exclusively on marketplaces and network-effect businesses",
   "https://www.obsessedwithmarketplaces.com"
  ],
  "geo": [
   "Primarily US, open to global marketplace founders",
   "https://www.obsessedwithmarketplaces.com"
  ]
 },
 "VSC Ventures": {
  "geo": [
   "early-stage fund for founders in North America",
   "https://www.vscventures.com/about"
  ],
  "seek": [
   "Move relentlessly and prioritize momentum",
   "https://www.vscventures.com/about"
  ]
 },
 "OVO Fund": {
  "stages": [
   "We invest in pre-seed companies",
   "https://www.ovofund.com"
  ],
  "seek": [
   "We back founders, not just ideas",
   "https://www.ovofund.com"
  ]
 },
 "Connect Ventures": {
  "lead": [
   "We often lead the first round pre product and pre revenues",
   "https://www.connectventures.co/"
  ],
  "geo": [
   "We invest across Europe, from our home in London",
   "https://www.connectventures.co/"
  ],
  "fits": [
   "AI, robotics, biotech, energy, manufacturing and defence",
   "https://www.connectventures.co/"
  ],
  "stages": [
   "investing in pre-seed and seed stage product companies",
   "https://www.connectventures.co/"
  ]
 },
 "Cherry Ventures": {
  "any": [
   "We invest across all industries and sectors across Europe",
   "https://cherry.vc/about"
  ],
  "geo": [
   "We invest across all industries and sectors across Europe",
   "https://cherry.vc/about"
  ],
  "stages": [
   "early-stage investors, from pre-seed to Series A",
   "https://cherry.vc/about"
  ],
  "fits": [
   "deep tech, from energy and space to robotics and industrials. We also back B2B software, fintech, healthtech, and consumer",
   "https://cherry.vc/about"
  ],
  "for_aiinfra": [
   "AI, from agents and applications to the infrastructure layer powering them",
   "https://cherry.vc/about"
  ]
 },
 "Concept Ventures": {
  "lead": [
   "Typically lead or co-lead",
   "https://concept.vc/about-us"
  ],
  "any": [
   "generalist investors, but pre-seed specialists",
   "https://concept.vc/about-us"
  ],
  "stages": [
   "generalist investors, but pre-seed specialists",
   "https://concept.vc/about-us"
  ],
  "geo": [
   "Europe's largest pre-seed fund",
   "https://concept.vc/"
  ]
 },
 "Credo Ventures": {
  "lead": [
   "Leading Pre-Seed rounds",
   "https://www.credoventures.com/"
  ],
  "stages": [
   "Leading Pre-Seed rounds",
   "https://www.credoventures.com/"
  ],
  "geo": [
   "We back the most ambitious founders from Central and Eastern Europe",
   "https://www.credoventures.com/"
  ],
  "seek": [
   "We back the most ambitious founders from Central and Eastern Europe",
   "https://www.credoventures.com/"
  ]
 },
 "MMC": {
  "lead": [
   "Our deepest experience is in leading Series A rounds",
   "https://mmc.vc/about-us/"
  ],
  "fits": [
   "focused on enterprise AI, fintech, data-driven health, data infrastructure and cloud",
   "https://mmc.vc/about-us/"
  ],
  "stages": [
   "we have partnered with founders from Seed and Series A stages",
   "https://mmc.vc/about-us/"
  ],
  "geo": [
   "venture capital fund investing in exceptional entrepreneurs across Europe",
   "https://mmc.vc"
  ]
 },
 "Golden Ventures": {
  "any": [
   "Sector Agnostic",
   "https://golden.ventures"
  ],
  "stages": [
   "Investing at Pre-seed, Seed, Seed+",
   "https://golden.ventures"
  ],
  "geo": [
   "we cannot invest outside of Canada and the U.S",
   "https://faq.golden.ventures"
  ],
  "lead": [
   "we generally like to lead or co-lead investments",
   "https://faq.golden.ventures"
  ],
  "fits": [
   "we've invested and developed expertise in consumer, SaaS, marketplaces, enterprise, and payments based businesses",
   "https://faq.golden.ventures"
  ],
  "wont": [
   "We do not invest in real estate, restaurants, films, medical devices, life sciences products where FDA Approval is still required",
   "https://faq.golden.ventures"
  ]
 },
 "Panache Ventures": {
  "any": [
   "we back founders across all sectors",
   "https://www.panache.vc"
  ],
  "geo": [
   "unwavering conviction in Canadian entrepreneurs",
   "https://www.panache.vc"
  ],
  "stages": [
   "Leading Pre-Seed & Seed Fund",
   "https://www.panache.vc"
  ]
 },
 "Ripple Ventures": {
  "lead": [
   "Typically lead or co-lead deals",
   "https://www.rippleventures.com"
  ],
  "stages": [
   "pre-incorporation, pre-product, or pre-traction",
   "https://www.rippleventures.com"
  ],
  "geo": [
   "Canadian and US startups that sell to global markets",
   "https://www.rippleventures.com"
  ],
  "seek": [
   "Have rare earned insight or technical depth to build what others can’t",
   "https://www.rippleventures.com"
  ],
  "fits": [
   "Vertical AI",
   "https://www.rippleventures.com"
  ],
  "for_aiinfra": [
   "AI Infra",
   "https://www.rippleventures.com"
  ]
 },
 "Two Small Fish": {
  "lead": [
   "ready to lead rounds but are also happy to co-lead",
   "https://twosmallfish.vc/approach"
  ],
  "stages": [
   "We focus on supporting pre-seed and seed-stage founders",
   "https://twosmallfish.vc/approach"
  ],
  "fits": [
   "Physical AI, AI Infrastructure, Advanced Computing Hardware",
   "https://twosmallfish.vc/approach"
  ],
  "geo": [
   "invest globally in deep tech",
   "https://twosmallfish.vc/approach"
  ],
  "only": [
   "Specifically, we invest in five key areas",
   "https://twosmallfish.vc/approach"
  ]
 },
 "N49P": {
  "geo": [
   "We focus on Canadian startups in the seed stage or earlier",
   "https://n49p.com/apply"
  ],
  "stages": [
   "Inception, pre-seed, and early seed",
   "https://n49p.com/founders"
  ],
  "seek": [
   "We seek founders who prioritize speed and execution over traditional credentials",
   "https://n49p.com/founders"
  ]
 },
 "NXTP": {
  "lead": [
   "we like to lead or co-lead rounds",
   "https://nxtp.vc/philosophy"
  ],
  "only": [
   "By exclusively focusing on B2B businesses in specific domains",
   "https://nxtp.vc/philosophy"
  ],
  "stages": [
   "We invest at every phase between a PowerPoint and Series A",
   "https://nxtp.vc/philosophy"
  ],
  "geo": [
   "founders across Latin America and the world",
   "https://nxtp.vc/philosophy"
  ],
  "fits": [
   "Specialization in enterprise, AI/ML, infrastructure & cloud, developer platforms, security, fintech & payments, e-commerce, logistics, and B2B platforms",
   "https://nxtp.vc/philosophy.html"
  ]
 },
 "Newtopia": {
  "lead": [
   "we can lead rounds, co-lead, follow strong leads",
   "https://newtopia.vc/manifesto/"
  ],
  "any": [
   "We have decided to be vertical-agnostic",
   "https://newtopia.vc/manifesto/"
  ],
  "stages": [
   "We invest in pre-seed and seed",
   "https://newtopia.vc"
  ],
  "geo": [
   "backing Latin American founders with $100K-$1M first checks",
   "https://newtopia.vc"
  ],
  "fits": [
   "mainly inclined to Fintech, B2B SaaS, Web3 and Future of Commerce , but for example Insurtech, Edtech, Wellness, Healthtech and Future of Work",
   "https://newtopia.vc/about-us/"
  ]
 },
 "Hi Ventures": {
  "lead": [
   "we only invest if we can lead or co-lead rounds",
   "https://hi.vc/faq"
  ],
  "wont": [
   "We do not invest in hardware startups, biotechnology or crypto",
   "https://hi.vc/faq"
  ],
  "fits": [
   "We are focused on Fintech, The Future of Commerce, Smart Cities, Foodtech, and Human Capital",
   "https://hi.vc/faq"
  ],
  "stages": [
   "We mainly focus on investing in Pre-Seed, Seed and Series A rounds",
   "https://hi.vc/faq"
  ],
  "geo": [
   "We invest in Latin American startups with global ambitions",
   "https://hi.vc"
  ],
  "for_health": [
   "Human Capital, including HR, EdTech, and HealthTech",
   "https://hi.vc/faq"
  ],
  "abroad": [
   "we back companies from Latin American countries and the rest of the world",
   "https://hi.vc/faq"
  ]
 },
 "IQ Capital": {
  "lead": [
   "we lead with $1-10m first tickets",
   "https://www.iqcapital.vc/contact"
  ],
  "stages": [
   "at pre-Seed, Seed, and Series A, across industries",
   "https://www.iqcapital.vc/contact"
  ],
  "geo": [
   "in Europe and beyond",
   "https://www.iqcapital.vc/contact"
  ],
  "fits": [
   "advancing intelligence, reinventing energy, accelerating computation, decoding biology",
   "https://www.iqcapital.vc/"
  ]
 },
 "Possible Ventures": {
  "fits": [
   "energy, resilience, space, health, compute and industrials",
   "https://www.possible.ventures/pitch-us"
  ],
  "stages": [
   "First cheque €350k to €2m, at pre-seed or seed",
   "https://www.possible.ventures/pitch-us"
  ],
  "geo": [
   "mainly in Europe and also in the US and Australia",
   "https://possible.ventures"
  ]
 },
 "BACKED": {
  "lead": [
   "We lead and invest early",
   "https://www.backed.vc/"
  ],
  "geo": [
   "Our mission is to invest in Europe's generational founders building globally relevant companies",
   "https://www.backed.vc/ethos"
  ],
  "stages": [
   "We are early stage investors leading Seed Rounds, investing between $500k and $5m as a first check",
   "https://www.backed.vc/ethos"
  ],
  "fits": [
   "the future of healthcare, the future of finance and the future of manufacturing",
   "https://www.backed.vc/ethos"
  ]
 },
 "SMOK Ventures": {
  "geo": [
   "early stage startups in Central and Eastern Europe and CEE diaspora globally",
   "https://www.smok.vc/faq/"
  ],
  "stages": [
   "in case of Delaware C-Corps at the pre-seed stage we usually invest using standard YC SAFE",
   "https://smok.vc/faq"
  ],
  "lead": [
   "We’ve led around 75% of the startup rounds we participated in",
   "https://smok.vc/faq"
  ],
  "any": [
   "We’re not limiting ourselves to specific industries",
   "https://smok.vc/faq"
  ],
  "fits": [
   "We especially like software development tools & artificial intelligence companies",
   "https://smok.vc/faq"
  ]
 },
 "Faber": {
  "stages": [
   "Pre-seed & Seed",
   "https://faber.vc"
  ],
  "geo": [
   "Southern Europe, selectively investing in Europe",
   "https://faber.vc"
  ],
  "lead": [
   "While we tend to lead, we have an extensive track record of partnering with VCs and angels in Europe and the US",
   "https://faber.vc/approach"
  ],
  "fits": [
   "vertical applied AI & AI governance, robotics, computational biology & chemistry, AI & data infrastructure, and novel computation paradigms",
   "https://faber.vc/focus"
  ]
 },
 "Serena": {
  "lead": [
   "strong preference for leading or co-leading rounds",
   "https://www.serena.vc/"
  ],
  "fits": [
   "Infrastructures via Serena Data Ventures II (modern data stack & AI, open-souce, blockchain, quantum)",
   "https://serena.vc"
  ],
  "stages": [
   "Pre-Seed to Series A",
   "https://www.serena.vc/"
  ],
  "geo": [
   "We back exceptional teams from Europe and the US",
   "https://www.serena.vc/"
  ],
  "for_consumer": [
   "Impact through Racine² (environment, education, well-being), and Consumer Innovation",
   "https://www.serena.vc/"
  ]
 },
 "Together Fund": {
  "ai": [
   "We focus on early-stage AI startups",
   "https://www.together.fund/"
  ],
  "fits": [
   "We exclusively invest in AI-native companies across horizontal applications, vertical solutions, healthcare, infrastructure, and consumer experiences",
   "https://together.fund"
  ],
  "stages": [
   "initial checks of $1M-$10M at Seed and Series A",
   "https://www.together.fund/"
  ],
  "geo": [
   "We specialize in the US-India corridor",
   "https://www.together.fund/"
  ]
 },
 "QED Investors": {
  "only": [
   "QED invests exclusively in fintech companies",
   "https://qedinvestors.com"
  ],
  "fits": [
   "QED invests exclusively in fintech companies",
   "https://qedinvestors.com"
  ],
  "geo": [
   "QED invests globally",
   "https://qedinvestors.com"
  ],
  "stages": [
   "QED invests in companies across their entire lifecycle from pre-seed to IPO",
   "https://qedinvestors.com"
  ]
 },
 "Flybridge": {
  "lead": [
   "we lead or co-lead rounds and are high-conviction",
   "https://www.flybridge.com/"
  ],
  "fits": [
   "ENABLEMENT, DEV TOOLS, MEMORY AND INFERENCE",
   "https://www.flybridge.com/"
  ],
  "stages": [
   "New York and Boston Based Early-Stage Venture Capital Firm Backing Seed Stage AI Companies",
   "https://flybridge.com"
  ],
  "ai": [
   "Early-stage investors backing ambitious founders building our AI-powered future",
   "https://flybridge.com"
  ],
  "for_enterprise": [
   "future of work, native ai, agentic business applications",
   "https://www.flybridge.com/"
  ],
  "for_consumer": [
   "Consumer AI, AI FOR BELONGING, CREATIVITY, FUTURE OF PLACE",
   "https://www.flybridge.com/"
  ],
  "for_aiinfra": [
   "AI ENABLEMENT, DEV TOOLS, MEMORY AND INFERENCE",
   "https://www.flybridge.com/"
  ]
 },
 "Oak HC/FT": {
  "fits": [
   "We define fintech as the intersection of technology and money",
   "https://www.oakhcft.com"
  ],
  "stages": [
   "from seed to growth",
   "https://www.oakhcft.com/"
  ],
  "lead": [
   "Why We Led Latitude's $35 Million Series A",
   "https://oakhcft.com"
  ],
  "for_health": [
   "The most consequential healthcare companies aren't building point solutions, they're restructuring how care is delivered, accessed, and paid for",
   "https://www.oakhcft.com"
  ]
 },
 "S3 Ventures": {
  "lead": [
   "We lead Seed, Series A, and Series B rounds",
   "https://www.s3vc.com/"
  ],
  "stages": [
   "We lead Seed, Series A, and Series B rounds",
   "https://www.s3vc.com/"
  ],
  "fits": [
   "software applications, IT infrastructure, developer tools and platforms, hardware",
   "https://www.s3vc.com/"
  ],
  "geo": [
   "INVESTING NATIONWIDE",
   "https://www.s3vc.com/"
  ],
  "for_health": [
   "We invest in companies improving the human condition",
   "https://www.s3vc.com/"
  ]
 },
 "ATX Venture Partners": {
  "ai": [
   "invests in AI-native companies with technical depth",
   "https://www.atxventurepartners.com/"
  ],
  "fits": [
   "industrial and physical operations, healthcare and enterprise, and financial services and infrastructure",
   "https://www.atxventurepartners.com/"
  ],
  "geo": [
   "investing across North America",
   "https://www.atxventurepartners.com/"
  ],
  "lead": [
   "Leading the round is just the beginning",
   "https://atxventurepartners.com"
  ]
 },
 "Bonfire Ventures": {
  "lead": [
   "We lead about 95% of our rounds",
   "https://www.bonfirevc.com/"
  ],
  "fits": [
   "Commerce Infrastructure | Enterprise AI | Fintech | GTM Tech | Digital Health | Industrial AI | Logistics & Supply Chain Technology | Physical AI | Vertical AI",
   "https://bonfirevc.com/faq"
  ],
  "wont": [
   "Every company we back sells to businesses",
   "https://www.bonfirevc.com/"
  ],
  "stages": [
   "leads seed rounds for AI-native B2B companies",
   "https://www.bonfirevc.com/"
  ],
  "ai": [
   "The non-negotiables AI-native B2B company",
   "https://bonfirevc.com/investment-criteria"
  ],
  "geo": [
   "Bonfire invests in U.S.-incorporated companies, no matter where their founders and teams are located",
   "https://www.bonfirevc.com/faq"
  ]
 },
 "Fika Ventures": {
  "lead": [
   "Fika leads almost all of our investments",
   "https://www.fika.vc/"
  ],
  "fits": [
   "AI-native services, cybersecurity, enterprise, fintech, healthcare, industrials, and vertical AI",
   "https://www.fika.vc/"
  ],
  "stages": [
   "Our first checks are typically in Seed rounds",
   "https://www.fika.vc/"
  ],
  "geo": [
   "Fika invests across the US and Canada",
   "https://www.fika.vc/"
  ]
 },
 "Inspired Capital": {
  "lead": [
   "leading early-stage rounds with checks from $500K to $20M",
   "https://www.inspiredcapital.com/"
  ],
  "any": [
   "Inspired is a generalist fund",
   "https://www.inspiredcapital.com/"
  ],
  "stages": [
   "where she invests in pre-seed through series A opportunities across sectors",
   "https://inspiredcapital.com"
  ],
  "fits": [
   "Commerce | Biotech | Parenting | Defense | Wellness | Quantum | Labor | Space | Education | Real Estate | Fintech | Robotics | Climate",
   "https://inspiredcapital.com"
  ]
 },
 "Tribeca Venture Partners": {
  "lead": [
   "We lead or co-lead seed and Series A rounds",
   "https://tribecavp.com/approach/"
  ],
  "fits": [
   "We invest across enterprise software, AI, fintech, healthcare, commerce, logistics",
   "https://tribecavp.com/approach/"
  ],
  "stages": [
   "Seed and Series A, where we lead or co-lead",
   "https://tribecavp.com/approach/"
  ],
  "geo": [
   "we invest across the U.S. where we can help",
   "https://tribecavp.com/approach/"
  ]
 },
 "Jump Capital": {
  "only": [
   "checks into AI infrastructure, AI applications, and cybersecurity",
   "https://jumpcap.com"
  ],
  "fits": [
   "checks into AI infrastructure, AI applications, and cybersecurity",
   "https://jumpcap.com"
  ],
  "geo": [
   "across North America and Israel",
   "https://jumpcap.com"
  ]
 },
 "Amplify.LA": {
  "lead": [
   "We lead approximately half the investments we make",
   "https://amplify.la/faq/"
  ],
  "fits": [
   "manufacturing, aerospace and defense, robotics, data-as-a-service, fintech, health IT, and supply chain",
   "https://amplify.la/faq/"
  ],
  "stages": [
   "We’re a pre-seed fund",
   "https://amplify.la/faq/"
  ],
  "geo": [
   "we invest in startups throughout North America",
   "https://amplify.la/faq/"
  ],
  "for_enterprise": [
   "We invest in B2B, AI, and frontier tech",
   "https://amplify.la/faq/"
  ]
 },
 "Alumni Ventures": {
  "stages": [
   "Pre-Seed to Series B",
   "https://www.av.vc/for-founders"
  ],
  "any": [
   "across all regions, and in (almost) all sectors",
   "https://av.vc/faq"
  ],
  "needsLead": [
   "AV engages after a lead VC is secured",
   "https://www.av.vc/for-founders"
  ]
 },
 "Dynamo Ventures": {
  "lead": [
   "allows us to lead, co-lead, and in some instances, follow",
   "https://dynamo.vc/about"
  ],
  "fits": [
   "manufacturing, logistics and transportation, and commerce enablement",
   "https://dynamo.vc/about"
  ],
  "stages": [
   "A global portfolio built from inception through seed",
   "https://dynamo.vc/portfolio"
  ],
  "geo": [
   "open to exceptional founders anywhere in the world",
   "https://dynamo.vc/about"
  ]
 },
 "Pillar VC": {
  "lead": [
   "We often lead our investments",
   "https://www.pillar.vc/belief/faqs/"
  ],
  "fits": [
   "We invest in enterprise intelligence, chips & semiconductors, robotics, bio and biotech",
   "https://www.pillar.vc/belief/faqs/"
  ],
  "stages": [
   "typically in pre-seed and seed-stage rounds",
   "https://www.pillar.vc/belief/faqs/"
  ],
  "geo": [
   "invests globally",
   "https://www.pillar.vc/belief/faqs/"
  ]
 },
 "Boldstart Ventures": {
  "stages": [
   "Since we only invest at inception",
   "https://boldstart.vc/what-we-dont-do/"
  ],
  "lead": [
   "leading those rounds upon company formation so founders can run fast out of gates",
   "https://boldstart.vc/resources/inception-investing-first/"
  ],
  "fits": [
   "Partnering from inception across cybersecurity, AI infrastructure, physical AI, and agents",
   "https://boldstart.vc"
  ]
 },
 "Champion Hill Ventures": {
  "lead": [
   "$300k-$500k checks to lead pre-seed rounds",
   "https://www.championhillventures.com/investments"
  ],
  "fits": [
   "Defense and hard technology",
   "https://www.championhillventures.com/"
  ],
  "stages": [
   "to lead pre-seed rounds and to participate in seed rounds",
   "https://www.championhillventures.com/investments"
  ]
 },
 "Squadra Ventures": {
  "lead": [
   "We are a lead investor",
   "https://www.squadra.vc/pages/investment-process"
  ],
  "stages": [
   "We invest in Pre-Seed, Seed and Series A companies",
   "https://www.squadra.vc/pages/investment-process"
  ],
  "niche": [
   "We invest in early-stage national security companies",
   "https://www.squadra.vc/"
  ],
  "fits": [
   "We invest in early-stage cyber and national security companies",
   "https://www.squadra.vc/"
  ]
 },
 "Humba Ventures": {
  "fits": [
   "We invest in hard tech and hard sectors",
   "https://humbaventures.com"
  ]
 },
 "Embark Ventures": {
  "fits": [
   "Intelligence, computation, and the semiconductors that power them",
   "https://embark.vc/"
  ],
  "stages": [
   "PRE-SEED & SEED",
   "https://embark.vc/"
  ],
  "geo": [
   "US & Canada",
   "https://embark.vc/"
  ],
  "for_robotics": [
   "Machines that understand and act in the physical world",
   "https://embark.vc/"
  ],
  "for_health": [
   "Engineering better outcomes for human health",
   "https://embark.vc/"
  ]
 },
 "Matchstick Ventures": {
  "stages": [
   "in pre-seed and seed-stage startups",
   "https://www.matchstick.vc/about"
  ],
  "geo": [
   "technology investor focused \"between the coasts",
   "https://www.matchstick.vc/about"
  ],
  "seek": [
   "backing founders with diverse backgrounds and life experiences",
   "https://www.matchstick.vc/about"
  ]
 },
 "Mercury Fund": {
  "fits": [
   "healthcare, energy and industrials, construction, manufacturing, and defense",
   "https://www.mercuryfund.com/resources/faq"
  ],
  "stages": [
   "raising Seed or Series A capital",
   "https://www.mercuryfund.com/resources/faq"
  ],
  "geo": [
   "focuses on startups outside of Silicon Valley",
   "https://www.mercuryfund.com/resources/faq"
  ],
  "lead": [
   "Mercury is almost always a lead or co-lead investor",
   "https://mercuryfund.com/about"
  ],
  "for_fintech": [
   "reinvent core industries including financial services, retail and supply chain, healthcare, energy and industrials",
   "https://www.mercuryfund.com/resources/faq"
  ],
  "for_enterprise": [
   "reinvent core industries including financial services, retail and supply chain, healthcare, energy and industrials",
   "https://www.mercuryfund.com/resources/faq"
  ]
 },
 "Mistral Venture Partners": {
  "fits": [
   "Early-stage capital for AI-native B2B founders",
   "https://mistral.vc"
  ],
  "stages": [
   "Stage Pre-Seed & Seed",
   "https://mistral.vc"
  ],
  "geo": [
   "Geography Canada & US",
   "https://mistral.vc"
  ],
  "wont": [
   "Early-stage capital for AI-native B2B founders",
   "https://mistral.vc"
  ],
  "ai": [
   "Early-stage capital for AI-native B2B founders",
   "https://mistral.vc"
  ]
 },
 "Portage": {
  "fits": [
   "We invest in early-stage companies at the cutting edge of fintech",
   "https://portageinvest.com/ventures"
  ],
  "only": [
   "We invest in early-stage companies at the cutting edge of fintech",
   "https://portageinvest.com/ventures"
  ],
  "stages": [
   "Seed to series C",
   "https://portageinvest.com/ventures"
  ],
  "geo": [
   "Partnering with founders in all markets",
   "https://portageinvest.com/ventures"
  ]
 },
 "MaRS IAF": {
  "any": [
   "Sector-agnostic",
   "https://marsiaf.com/approach/"
  ],
  "stages": [
   "from first cheques through seed",
   "https://marsiaf.com/approach/"
  ],
  "geo": [
   "companies building strong local presence",
   "https://marsiaf.com/approach/"
  ]
 },
 "Rhino": {
  "geo": [
   "the first investor in overlooked Canadian companies",
   "https://rhinovc.com"
  ],
  "stages": [
   "typically first investing at pre-seed to Series A",
   "https://rhinovc.com/assets/index-IeZM1d67.js"
  ],
  "any": [
   "Sector-agnostic investors",
   "https://rhinovc.com/assets/index-IeZM1d67.js"
  ]
 },
 "Staircase Ventures": {
  "lead": [
   "leads pre-seed and seed stage investment rounds",
   "https://staircaseventures.com"
  ],
  "fits": [
   "We invest primarily in B2B software companies",
   "https://staircaseventures.com"
  ],
  "stages": [
   "leads pre-seed and seed stage investment rounds",
   "https://staircaseventures.com"
  ],
  "geo": [
   "invests in Canadian-based companies",
   "https://staircaseventures.com"
  ]
 },
 "Impression Ventures": {
  "lead": [
   "We lead/ co-lead Seed investments",
   "https://impression.ventures"
  ],
  "fits": [
   "Fintech Specialists",
   "https://impression.ventures"
  ],
  "only": [
   "Fintech Specialists",
   "https://impression.ventures"
  ],
  "stages": [
   "We specialize in leading Seed rounds across North America",
   "https://impression.ventures"
  ],
  "geo": [
   "We specialize in leading Seed rounds across North America",
   "https://impression.ventures"
  ]
 },
 "Mosaic Ventures": {
  "lead": [
   "leading or co-leading a small number of investments per year",
   "https://mosaicventures.com"
  ],
  "any": [
   "AI applications will massively impact the way we work and live, and are our sole focus",
   "https://mosaicventures.com"
  ],
  "ai": [
   "AI applications will massively impact the way we work and live, and are our sole focus",
   "https://mosaicventures.com"
  ],
  "wont": [
   "AI applications will massively impact the way we work and live, and are our sole focus",
   "https://mosaicventures.com"
  ],
  "stages": [
   "investing $1-10M at Seed and Series A",
   "https://mosaicventures.com"
  ],
  "geo": [
   "we partner with the continent’s leading AI entrepreneurs",
   "https://mosaicventures.com"
  ]
 },
 "henQ": {
  "fits": [
   "We like any early stage B2B business that is simply a little different",
   "https://henq.vc"
  ],
  "only": [
   "the venture capital fund for B2B startups",
   "https://henq.vc"
  ],
  "geo": [
   "We back the best European founders",
   "https://henq.vc"
  ]
 },
 "Beringea": {
  "lead": [
   "We tend to lead Series A or Series B rounds",
   "https://beringea.co.uk/about"
  ],
  "stages": [
   "We tend to lead Series A or Series B rounds",
   "https://beringea.co.uk/about"
  ],
  "geo": [
   "For U.K. and European entrepreneurs",
   "https://beringea.co.uk/about"
  ],
  "any": [
   "successful investing across a wide range of sectors",
   "https://beringea.co.uk"
  ]
 },
 "DGF": {
  "lead": [
   "We lead US$1M–US$3M rounds with a board seat",
   "https://dgf.com.br"
  ],
  "fits": [
   "We back B2B software architectures",
   "https://dgf.com.br"
  ],
  "only": [
   "Building something meaningful in B2B software",
   "https://dgf.com.br"
  ],
  "stages": [
   "Seed / Series A",
   "https://dgf.com.br"
  ],
  "geo": [
   "Founded in São Paulo",
   "https://dgf.com.br"
  ]
 },
 "Original Capital": {
  "seek": [
   "We back founders building for the new world",
   "https://www.originalcapital.com"
  ]
 },
 "Trind": {
  "lead": [
   "Sometimes we lead rounds, sometimes we join great syndicates",
   "https://trind.vc/the-trind-way"
  ],
  "fits": [
   "We back bold consumer ideas across Europe — from apps you love to marketplaces that change how we shop and play",
   "https://trind.vc"
  ],
  "only": [
   "Consumer or community-driven models",
   "https://trind.vc/the-trind-way"
  ],
  "geo": [
   "European focus",
   "https://trind.vc/the-trind-way"
  ]
 },
 "Pitchdrive": {
  "lead": [
   "Pitchdrive leads Backbone round of €4M",
   "https://www.pitchdrive.com/stories/pitchdrive-leads-backbone-round-of-eur4m-to-build-the-compliance-os-for-food-and-feed"
  ],
  "any": [
   "Industry agnostic, at pre-seed and seed",
   "https://pitchdrive.com"
  ],
  "ai": [
   "Exceptional AI-native founders",
   "https://pitchdrive.com"
  ],
  "fits": [
   "Software that rebuilds how businesses run, from vertical AI tools to the infrastructure underneath",
   "https://pitchdrive.com"
  ],
  "for_consumer": [
   "Products people reach for every day. Brands and apps with real pull",
   "https://pitchdrive.com"
  ],
  "for_hardware": [
   "Physical products where the durable edge lives in the software: robotics, devices and systems",
   "https://pitchdrive.com"
  ],
  "for_robotics": [
   "Physical products where the durable edge lives in the software: robotics, devices and systems",
   "https://pitchdrive.com"
  ],
  "stages": [
   "Industry agnostic, at pre-seed and seed",
   "https://pitchdrive.com"
  ],
  "geo": [
   "early-stage startups in Europe and beyond",
   "https://www.pitchdrive.com/stories/pitchdrive-closes-oversubscribed-eu60m-fund-iv-to-back-europes-ai-native-founders"
  ],
  "for_aiinfra": [
   "AI-native products (vertical AI, developer infrastructure, agent platforms)",
   "https://www.pitchdrive.com/stories/pitchdrive-closes-oversubscribed-eu60m-fund-iv-to-back-europes-ai-native-founders"
  ],
  "for_devtools": [
   "AI-native products (vertical AI, developer infrastructure, agent platforms)",
   "https://www.pitchdrive.com/stories/pitchdrive-closes-oversubscribed-eu60m-fund-iv-to-back-europes-ai-native-founders"
  ]
 },
 "Newfund": {
  "lead": [
   "usually as lead or co-lead",
   "https://newfundcap.com/founders"
  ],
  "any": [
   "It invests in software, deeptech and tech-enabled services",
   "https://newfundcap.com/founders"
  ],
  "wont": [
   "Newfund does not invest in biotech (drug development), in crypto",
   "https://newfundcap.com/founders"
  ],
  "stages": [
   "Newfund backs European tech startups from pre-seed to pre-Series A",
   "https://newfundcap.com/founders"
  ],
  "geo": [
   "Newfund backs founders in Europe and the US",
   "https://newfundcap.com/founders"
  ],
  "fast": [
   "Newfund answers most decks within a few days",
   "https://newfundcap.com/founders"
  ],
  "cap": [
   "It participates in rounds from €800k to €10M",
   "https://newfundcap.com/founders"
  ]
 },
 "Adara Ventures": {
  "lead": [
   "Long-term lead investor through multiple rounds",
   "https://adara.vc/about"
  ],
  "fits": [
   "New Data Frontiers, Trusted AI Infrastructure, Deep Domain Computation, Real-World Systems",
   "https://adara.vc"
  ],
  "stages": [
   "Seed to Growth",
   "https://adara.vc"
  ],
  "geo": [
   "Europe (75%) and Americas (25%)",
   "https://adara.vc"
  ],
  "for_hardware": [
   "Industrial automation, energy grids, manufacturing, mobility, and embedded hardware",
   "https://adara.vc/about"
  ],
  "for_robotics": [
   "Industrial automation, energy grids, manufacturing, mobility, and embedded hardware",
   "https://adara.vc/about"
  ]
 },
 "Swisscom Ventures": {
  "fits": [
   "Artificial Intelligence | Deeptech | Robotics | Sustainability | AgTech | EdTech | Enterprise Solutions | Fintech | Cybersecurity | Cloud",
   "https://ventures.swisscom.com/strategy/"
  ],
  "stages": [
   "We target Seed to Series C rounds",
   "https://ventures.swisscom.com/strategy/"
  ],
  "geo": [
   "we also focus on North America, Europe, and Israel",
   "https://ventures.swisscom.com/about/"
  ]
 },
 "Kaya": {
  "fits": [
   "We support 60+ teams building at the frontier of digital, physical, and consumer economies",
   "https://kaya.vc"
  ],
  "for_robotics": [
   "technologies that go beyond software: energy, biology, materials and physical AI",
   "https://kaya.vc/ethos"
  ],
  "stages": [
   "Pre+Seed Round",
   "https://kaya.vc"
  ],
  "geo": [
   "Central and Eastern Europe and its global diaspora",
   "https://kaya.vc/ethos"
  ]
 },
 "Vendep Capital": {
  "lead": [
   "We typically lead the round",
   "https://vendep.com/pitch"
  ],
  "ai": [
   "If you’re an AI-native B2B software founder raising funding, we’re all ears",
   "https://vendep.com/pitch"
  ],
  "fits": [
   "we only invest in B2B SaaS companies based in the Nordics or Baltics",
   "https://vendep.com/pitch"
  ],
  "only": [
   "we only invest in B2B SaaS companies",
   "https://vendep.com/pitch"
  ],
  "wont": [
   "If you’re building a consumer app, hardware product, or are outside our core region",
   "https://vendep.com/pitch"
  ],
  "stages": [
   "Most of our investments are in pre-seed and seed-stage companies",
   "https://vendep.com/pitch"
  ],
  "geo": [
   "either you’re based in the Nordics or Baltics, or your founding team comes from the region",
   "https://www.vendep.com/our-approach"
  ],
  "fast": [
   "We go through all submissions on a weekly basis and will get back to you no matter what",
   "https://vendep.com/pitch"
  ]
 },
 "Graphite Ventures": {
  "lead": [
   "high-conviction lead investor for your pre-seed or seed round",
   "https://www.graphitevc.com/contact/"
  ],
  "fits": [
   "early-stage capital-efficient enterprise software and hardware companies",
   "https://www.graphitevc.com/contact/"
  ],
  "only": [
   "We invest exclusively in Canadian companies creating hardware and software tech solutions",
   "https://www.graphitevc.com/contact/"
  ],
  "stages": [
   "Our sweet spot is Pre-Seed and Seed",
   "https://www.graphitevc.com/contact/"
  ],
  "geo": [
   "We invest exclusively in Canadian founders and B2B tech companies",
   "https://www.graphitevc.com/philosophy/"
  ]
 },
 "Pelorus": {
  "any": [
   "Newfoundland & Labrador, Sector Agnostic",
   "https://pelorusvc.com"
  ],
  "stages": [
   "Stage Pre-seed & seed",
   "https://pelorusvc.com"
  ],
  "geo": [
   "We are a Venture Capital fund focused on Newfoundland and Labrador",
   "https://pelorusvc.com"
  ]
 },
 "TheVentureCity": {
  "fits": [
   "across sectors like fintech, health, logistics or cybersecurity. Mostly B2B software",
   "https://www.theventure.city/q-a-theventurecity"
  ],
  "stages": [
   "We invest at Series A, when startups have product-market fit and clear growth traction",
   "https://www.theventure.city/q-a-theventurecity"
  ],
  "geo": [
   "We invest across Europe, the United States and LatAm",
   "https://www.theventure.city/q-a-theventurecity"
  ]
 },
 "Senovo": {
  "fits": [
   "primarily in the areas of cybersecurity, industrial tech, open source, infrastructure, SaaS or other deep tech B2B software products",
   "https://senovo.vc"
  ],
  "only": [
   "We are an early-stage B2B software fund",
   "https://senovo.vc"
  ],
  "stages": [
   "Seed & Series A | Stage Focus",
   "https://senovo.vc"
  ],
  "geo": [
   "a new generation of European B2B software companies",
   "https://senovo.vc"
  ]
 },
 "Speedinvest": {
  "lead": [
   "leading 85% of initial rounds",
   "https://www.speedinvest.com/how-we-work"
  ],
  "fits": [
   "AI & Infra | Climate Tech & Industrial Tech | Deep Tech | Fintech & DeFi | Health & Bio | Consumer",
   "https://www.speedinvest.com"
  ],
  "stages": [
   "Investing in pre-seed, seed and growth-stage companies",
   "https://www.speedinvest.com/how-we-work"
  ],
  "geo": [
   "across Europe and beyond",
   "https://www.speedinvest.com/how-we-work"
  ]
 },
 "b2venture": {
  "stages": [
   "We invest in companies in Pre-Seed, Seed, and Series A financing rounds",
   "https://www.b2venture.vc/contact"
  ],
  "geo": [
   "We are focused on Europe",
   "https://www.b2venture.vc/contact"
  ],
  "seek": [
   "We invest at the earliest stages in the best ideas and the brightest minds",
   "https://www.b2venture.vc"
  ]
 }
};
if (typeof module !== "undefined") module.exports = { EVIDENCE };
