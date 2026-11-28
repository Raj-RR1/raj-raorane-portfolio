// All page content lives here. Items marked CONFIRM need Raj to check the
// wording or dates before this ships to production.
//
// Confidentiality: client work and unreleased products appear only as
// anonymized cards (no client, product name or repo). NEAR is named only for
// ArQ and public events. Skyll client schools are never named, and nothing
// links to a private repository.

export const profile = {
  name: "Raj Raorane",
  role: "SDE 2 at Falkram",
  email: "rajraorane576@gmail.com",
  goal: "Open to Developer Relations roles in AI developer tools.",
  // Raj's selfie, background replaced with a slate backdrop.
  photo: "/photos/raj-headshot.jpg",
  // Set to "/raj-raorane-resume.pdf" once the PDF is in public/.
  resumeUrl: null,
  links: [
    { label: "GitHub", href: "https://github.com/Raj-RR1" },
    { label: "X", href: "https://x.com/raorane_raj" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/raj-raorane-45b2b4166/" },
  ],
};

export const links = {
  falkram: "https://www.falkram.com",
  skyll: "https://www.skyllai.com",
  arq: "https://thearqhive.org",
  ironclawWeather: "https://github.com/Raj-RR1/ironclaw-weather-tool-gitorial",
  ironclawCalculator: "https://github.com/Raj-RR1/ironclaw-calculator-tool-gitorial",
  nearAiDemo: "https://github.com/Raj-RR1/near-ai-demo",
  // Live app; the repo itself is private.
  workshopRooms: "https://workshop-rooms.vercel.app/",
  ironclawRecap: "https://x.com/TheArQHive/status/2087218396886946121",
};

export const startHere = [
  {
    format: "Workshop + Tutorial",
    title: "Build your first IronClaw agent tool",
    href: links.ironclawWeather,
    summary:
      "A hands-on session on IronClaw, a secure runtime for AI agents, with a step-by-step Rust lab where attendees build a sandboxed WASM tool their agent can call.",
    extra: { label: "Event recap", href: links.ironclawRecap },
  },
  {
    format: "Workshop starter",
    title: "Confidential AI inference in three steps",
    href: links.nearAiDemo,
    summary:
      "Starter repo for a NEAR India workshop: private inference inside hardware enclaves (TEEs) using the standard OpenAI SDK, running in three commands.",
  },
  {
    format: "Production",
    title: "Skyll: AI grading for schools",
    href: links.skyll,
    summary:
      "Falkram's AI grading product, live with coaching institutes in India. I work on the Android intake app, the upload pipeline, security and CI.",
  },
];

export const falkram = [
  {
    title: "Skyll",
    href: links.skyll,
    tag: "AI product · production",
    summary:
      "Schools scan handwritten answer sheets; Skyll reads them, grades each question with evidence a teacher can review, and publishes reports.",
    // From Raj's 18 merged PRs, Jul–Oct 2026. Keep school names and internal ticket IDs out.
    myRole:
      "I built and hardened the Android app teachers use to scan answer sheets: no more lost scans, instant startup, reliable uploads. I also closed the pre-launch security audit and added CI and deploy quality gates.",
  },
  // Unreleased. Until launch, never add the client, product name, repo link,
  // screenshots or how sales work. Make it specific only after release.
  {
    title: "Commerce platform",
    href: null,
    tag: "Unreleased",
    summary: "A commerce platform Falkram is building. Details once it launches.",
    myRole: "I built the order operations APIs and the scheduled jobs that keep stock and orders consistent.",
  },
  // Client work: name only the kind of work. Never add client names, links,
  // features, modules, architecture or tech stack.
  {
    title: "Client platforms",
    href: null,
    tag: "Client work",
    summary: "Platforms Falkram builds for its clients: an enterprise SaaS platform and a custom ERP.",
    myRole: "Backend, access-control and security work on both.",
  },
  {
    title: "ArQ",
    href: links.arq,
    tag: "Community · NEAR City Node",
    summary:
      "Falkram's on-ground community: 15+ rooms and 1,200+ builders so far. Since September 2026 it is NEAR's official city node for India (Legion India).",
    // CONFIRM: Raj's role in ArQ.
    myRole: "My ArQ sessions on AI agents are listed under Teaching.",
  },
];

export const tutorials = [
  {
    format: "Tutorial",
    year: "2026",
    title: "IronClaw weather tool gitorial",
    href: links.ironclawWeather,
    summary:
      "Turn a Rust library into a sandboxed IronClaw tool that geocodes a city and returns live weather to an AI agent. Numbered TODOs, one checkpoint at a time.",
  },
  {
    format: "Tutorial",
    year: "2026",
    title: "IronClaw calculator tool gitorial",
    href: links.ironclawCalculator,
    summary:
      "A smaller first lab: parse structured JSON from the agent, handle edge cases like division by zero, and return a typed result.",
  },
  {
    format: "Starter repo",
    year: "2026",
    title: "NEAR AI confidential inference demo",
    href: links.nearAiDemo,
    summary:
      "Workshop starter for running private inference on NEAR AI Cloud's TEE hardware with the standard OpenAI SDK in Node.js.",
  },
  {
    format: "Tool",
    year: "2026",
    title: "Workshop Rooms",
    href: links.workshopRooms,
    summary:
      "Handing out API keys, connection strings and commands to a full room is the slowest part of any workshop. The instructor fills a short-lived room with keys, links, commands and announcements; attendees join with a code, no signup, and download everything as a .env or config.json in one click. Rooms expire on their own. Spring Boot, Postgres, React.",
  },
];

// Event photos come from the ArQ, GRYD and Pala Labs posts linked on each item;
// every photo links back to its post as credit. Recap videos are ArQ's, re-encoded
// to 720p in public/videos, and each credits its original post.
export const gallery = [
  {
    src: "/photos/strip-ironclaw-atlas.jpg",
    alt: "Students coding on laptops during a hands-on AI agent workshop",
    caption: "IronClaw workshop, ATLAS SkillTech · 2026",
    href: "https://x.com/TheArQHive/status/2087218396886946121",
  },
  {
    src: "/photos/strip-agentx-terna.jpg",
    alt: "Group photo of AgentX Ideathon participants in a classroom",
    caption: "NEAR AgentX Ideathon, Terna College · 2026",
    href: "https://x.com/TheArQHive/status/2105998209504137548",
  },
  {
    src: "/photos/strip-sahyadri.jpg",
    alt: "A speaker presenting to a room of students with laptops",
    caption: "Polkadot Masterclass, Sahyadri College · 2025",
    href: "https://x.com/Edgetributors/status/1987952855798739416?s=20",
  },
  {
    src: "/photos/strip-nitk.jpg",
    alt: "A speaker at a podium presenting slides beside a Polkadot banner",
    caption: "Polkadot Workshop, NITK · 2025",
    href: "https://x.com/Edgetributors/status/1959236691438559625?s=20",
  },
  {
    src: "/photos/strip-hyderabad.jpg",
    alt: "Group photo of Road to Sub0 attendees holding a HYD DAO flag",
    caption: "Road to Sub0, Hyderabad · 2025",
    href: "https://x.com/Edgetributors/status/1978828520731140188?s=20",
  },
  {
    src: "/photos/strip-iit-roorkee.jpg",
    alt: "A speaker with a microphone explaining a consensus diagram on a slide",
    caption: "Substrate workshop, IIT Roorkee · 2024",
    href: "https://x.com/Edgetributors/status/1850973140169716139?s=20",
  },
];

// CONFIRM: Raj's role at each ArQ event (speaker, workshop lead, organiser, mentor).
export const workshops = [
  {
    format: "Ideathon",
    date: "Oct 2026",
    title: "NEAR AgentX Ideathon, Terna College, Nerul",
    href: "https://x.com/TheArQHive/status/2105998209504137548",
    video: { src: "/videos/agentx.mp4", poster: "/videos/posters/agentx.jpg", credit: "https://x.com/TheArQHive/status/2105998209504137548" },
    photo: { src: "/photos/row-agentx-terna.jpg", alt: "Students working together in front of a NEAR AI whiteboard" },
    summary: "Students took real-world problems and built AI agent ideas around them. Run by ArQ for NEAR Legion India.",
  },
  {
    format: "Meetup",
    date: "Sep 2026",
    title: "NEAR Builder's Café: Roast My Repo, Mumbai",
    href: "https://x.com/TheArQHive/status/2104534785716793454",
    video: { src: "/videos/builders-cafe.mp4", poster: "/videos/posters/builders-cafe.jpg", credit: "https://x.com/TheArQHive/status/2106308927692648765" },
    photo: { src: "/photos/row-builders-cafe.jpg", alt: "Builders smiling around a long dinner table at Builder's Café" },
    summary: "15–20 builders each pitch what they're stuck on, and the room helps them get unstuck. No pitch decks, just code and architecture debates.",
  },
  {
    format: "Workshop",
    date: "Sep 2026",
    title: "NEAR Legion India at Terna Engineering College",
    href: "https://x.com/TheArQHive/status/2096125170637525437",
    video: { src: "/videos/terna.mp4", poster: "/videos/posters/terna.jpg", credit: "https://x.com/TheArQHive/status/2096125170637525437" },
    photo: { src: "/photos/row-terna.jpg", alt: "A packed lecture hall of students at Terna Engineering College" },
    summary: "Agentic AI and hands-on building on NEAR, with ISTE TEC.",
  },
  {
    format: "Workshop",
    date: "Aug 2026",
    title: "NEAR Legion India: ITM Institute + Your Agent",
    href: "https://x.com/TheArQHive/status/2096878509570535792",
    photo: { src: "/photos/row-itm.jpg", alt: "A mentor helping a student at a laptop during the ITM workshop" },
    video: { src: "/videos/itm.mp4", poster: "/videos/posters/itm.jpg", credit: "https://x.com/TheArQHive/status/2096878509570535792" },
    summary: "Build your own AI agent with NEAR: agent fundamentals, hands-on with IronClaw, then a live buildathon. 214 RSVPs, with GrowSphere Community.",
  },
  {
    format: "Workshop",
    date: "Jul 2026",
    title: "The Agentic Future Masterclass, ATLAS SkillTech University",
    href: links.ironclawRecap,
    photo: { src: "/photos/row-ironclaw-atlas.jpg", alt: "A full room of workshop attendees with laptops" },
    summary: "AI foundations, AI agents and blockchain security, TEEs and the IronClaw framework, then a hands-on NEAR AI Cloud workshop. 162 RSVPs, with GrowSphere Community.",
  },
  {
    format: "Meetup",
    date: "Jun 2026",
    title: "NEAR Legion India: Agents You Can Trust, Mumbai",
    href: "https://x.com/TheArQHive/status/2069717588809290189",
    photo: { src: "/photos/row-mumbai-jun.jpg", alt: "A room of builders at the Agents You Can Trust meetup" },
    video: { src: "/videos/mumbai-jun.mp4", poster: "/videos/posters/mumbai-jun.jpg", credit: "https://x.com/TheArQHive/status/2069717588809290189" },
    summary: "An afternoon on building AI agents people can trust, at Lumos Cowork. 174 RSVPs.",
  },
  {
    format: "Workshop",
    date: "Nov 2025",
    title: "Polkadot Masterclass, Sahyadri College",
    href: "https://x.com/Edgetributors/status/1987952855798739416?s=20",
    photo: { src: "/photos/row-sahyadri.jpg", alt: "Group photo of masterclass attendees in a classroom" },
    summary: "A 3-hour Polkadot masterclass with the Sahyadri Open-Source Community.",
  },
  {
    format: "Talk",
    date: "Oct 2025",
    title: "Road to Sub0 Meetup, Nagpur",
    href: "https://x.com/Edgetributors/status/1979611973986971687?s=20",
    photo: { src: "/photos/row-nagpur.jpg", alt: "Group photo of meetup attendees" },
    summary: "Led the talks for 40+ builders exploring the Polkadot ecosystem.",
  },
  {
    format: "Talk",
    date: "Oct 2025",
    title: "Road to Sub0 Meetup, Hyderabad",
    href: "https://x.com/Edgetributors/status/1978828520731140188?s=20",
    photo: { src: "/photos/row-hyderabad.jpg", alt: "Builders seated in a meetup space beside a Polkadot banner" },
    summary: "Gave all the presentations for 35+ builders on Polkadot, Substrate and how to get started.",
  },
  {
    format: "Workshop",
    date: "Aug 2025",
    title: "Polkadot Workshop, NITK",
    href: "https://x.com/Edgetributors/status/1959236691438559625?s=20",
    photo: { src: "/photos/row-nitk.jpg", alt: "A lecture hall of students with laptops" },
    summary: "Web3 history, consensus, cryptography, Merkle trees and ink! smart contracts.",
  },
  {
    format: "Workshop",
    date: "Feb 2025",
    title: "Polkadot India Workshops Series, 2nd edition, IIT Bombay",
    href: "https://luma.com/oh5qzp1s",
    summary: "Two days, 405 attendees, ahead of Gavin Wood's JAM Tour: web3 history and cryptography fundamentals through FRAME pallets, ink!, XCM and preparing for JAM. Co-hosted with WnCC, IIT Bombay's coding club.",
  },
  {
    format: "Interview",
    date: "Feb 2025",
    title: "IIT Bombay, during Gavin Wood's JAM tour",
    href: "https://x.com/pala_labs/status/1953083708661219749?s=20",
    photo: { src: "/photos/row-iit-bombay.jpg", alt: "Still from the IIT Bombay interview video" },
    summary: "On the path from Edgeware to Polkadot and JAM, and why builder imagination matters.",
  },
  {
    format: "Workshop",
    date: "Dec 2024",
    title: "Polkadot ink! Workshop, ETHIndia",
    href: "https://x.com/Edgetributors/status/1864998306801140068?s=20",
    photo: { src: "/photos/row-ethindia.jpg", alt: "ETHIndia 2024 Polkadot workshop poster" },
    summary: "Represented Polkadot with a hands-on smart contract workshop.",
  },
  {
    format: "Workshop",
    date: "Oct 2024",
    title: "Polkadot India Workshops Series, 1st edition, IIT Roorkee",
    href: "https://x.com/Edgetributors/status/1850973140169716139?s=20",
    photo: { src: "/photos/row-iit-roorkee.jpg", alt: "A speaker presenting at a blackboard to a classroom" },
    summary: "Co-hosted an introduction to Substrate, the Polkadot-SDK and Polkadot Blockchain Academy activities.",
  },
];

export const mentorship = [
  {
    format: "Mentorship",
    date: "Jun 2025",
    title: "Eliminator Round, Polkadot hackathon",
    href: "https://x.com/Edgetributors/status/1933075382393274874?s=20",
    summary: "Mentored 190 hackers over 8 days as they built 40 projects on PolkaVM and AssetHub.",
  },
  {
    format: "Mentorship",
    date: "Nov 2025",
    title: "36-hour hackathon, Sahyadri College",
    href: null,
    summary: "Mentored student teams through the build.",
  },
];

export const builds = [
  {
    format: "Build",
    date: "2025–26",
    title: "Agent Dot",
    href: "https://github.com/edgeware-network/agent-dot",
    summary:
      "A chat app where AI agents turn plain-language requests into Polkadot transactions: staking, nomination pools and cross-chain (XCM) transfers. I built the staking and nomination-pool agents, rebuilt the wallet layer, and added batch transactions with a live transaction queue. Next.js, TypeScript, Vercel AI SDK, polkadot-api.",
  },
  {
    format: "Build",
    date: "2023–24",
    title: "Edgeware node runtime upgrade",
    href: "https://github.com/edgeware-network/edgeware-node/tree/prerelease_v4.0.8",
    summary: "Moved Edgeware's Substrate node and runtime across Polkadot SDK releases, up to polkadot-v0.9.25, updating dependencies and node components for a forkless runtime upgrade. SubXT integration tests checked chain behaviour across the upgrade. Rust.",
  },
];

export const experience = [
  {
    dates: "Sep 2026 — Present",
    role: "SDE 2",
    company: "Falkram",
    href: links.falkram,
    summary:
      "Engineering studio building AI, software and connected hardware. I ship on Skyll, our AI grading product, and on client platforms, and I run developer sessions through ArQ, our community arm and NEAR's city node in India.",
    tags: ["TypeScript", "React", "Expo", "Node.js", "Python/Django", "Postgres", "TEEs", "Rust/WASM"],
  },
  {
    dates: "Jan 2023 — Mar 2026",
    role: "Founding Engineer",
    company: "GRYD (formerly Edgetributors)",
    href: "https://x.com/TeamGRYD",
    summary:
      "Grant-funded team building on Polkadot. I worked on AgentDOT, an AI app for the Polkadot ecosystem (wallet integrations, transaction flows, multi-agent features), using Claude Code and Gemini CLI for implementation, debugging, tests and docs. I migrated a Substrate chain across major releases with SubXT integration tests, and ran the education side: university workshops, ETHIndia, Road to Sub0 meetups and hackathon mentoring.",
    tags: ["Rust", "Substrate", "SubXT", "Next.js", "TypeScript", "Vercel AI SDK", "Claude Code"],
  },
  {
    dates: "Nov 2022 — Jan 2023",
    role: "Software Engineer",
    company: "Servosys Solutions",
    href: null,
    summary:
      "Production support: monitored systems, investigated application issues, ran SQL analysis and handled access-control requests.",
    tags: ["SQL", "Production support"],
  },
  {
    dates: "Mar 2021 — Oct 2022",
    role: "Assistant System Engineer",
    company: "Tata Consultancy Services",
    href: null,
    summary:
      "Built and maintained Java backends for core banking (accounts, loans, deposits, general ledger), including migrating the Bancslinc application to the Struts-based branch channel used across SBI branches in India.",
    tags: ["Java", "Struts", "SQL"],
  },
];
