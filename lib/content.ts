// All copy and data for the site. Edit here; pages and components read from this file.

export type Lane = [name: string, detail: string];
/** [from lane, to lane, label]. from === to draws a step inside one lane. */
export type Step = [from: number, to: number, label: string];

export type Case = {
  id: string;
  name: string;
  tag: string;
  acc: string;
  bg: string;
  light?: boolean;
  summary: string;
  meta: [string, string][];
  stack: string[];
  lanes: Lane[];
  steps: Step[];
  cap: string;
  problem: string;
  approach: string;
  role: string;
  learnTitle?: string;
  learn: string[];
  video?: { src: string; poster: string; label: string };
  /** When set, the case study shows only the problem and this notice. */
  wip?: string;
};

/** Project links. An empty value hides that button. live = deployed website, github = repository. */
export const LINKS: Record<string, { live: string; github: string }> = {
  stashit:{live:'https://stashit-node.pages.dev/',github:'https://github.com/Manish-S-P/StashIt-Node'},
  coastly:{live:'',github:'https://github.com/Manish-S-P/Blockchain-Based-Bluecarbon-MRV-System'},
  nightcrew:{live:'',github:''}
};

export const CASES: Case[] = [
 {id:'stashit',name:'StashIT',tag:'Live',acc:'#2b59ff',bg:'radial-gradient(120% 90% at 100% 0,#4d7cff,#1a3fd6 55%,#0f2a9e)',
  summary:'Temporary file sharing with no accounts: a stash is just a name and a password.',
  meta:[['Role','Solo, design to deployment'],['Status','Live on Cloudflare Pages and Render'],['Type','Personal project']],
  stack:['React','Cloudflare Pages','Node.js','Express','Render','MongoDB','Cloudflare R2'],
  lanes:[['Browser','React on Cloudflare Pages'],['API','Express on Render'],['MongoDB','Stash records'],['Cloudflare R2','File storage']],
  steps:[[0,1,'Stash name and password'],[1,2,'Find stash, check password'],[1,0,'Access token'],[0,1,'Ask for an upload link'],[1,0,'Short-lived signed link'],[0,3,'Upload the file straight to storage'],[1,1,'Remove stash after expiry or first download']],
  cap:'Request flow for opening a stash and uploading a file.',
  video:{src:'/media/stashit-demo.mp4',poster:'/media/stashit-demo-poster.jpg',label:'StashIT product video: creating a stash with a title, password and timer'},
  problem:'Moving a file between devices or to a friend usually means signing in somewhere or emailing it to yourself. Tools like dontpad solve this for text, but nothing that simple existed for files.',
  approach:'No sign-up at all. Anyone with the same name and password opens the same stash, uploads up to 100 MB, and picks how long it lives, from one minute to seven days, with an optional burn-after-read mode.',
  role:'I designed the API and data model, built the backend, and deployed the frontend on Cloudflare Pages and the backend on Render.',
  learn:['Files never pass through my server. Signed links let the browser upload to and download from R2 directly, which keeps a small Render instance fast.','The password is checked once and swapped for a token, so later requests do not resend it.','Every stash expires by design, so cleanup is part of the core flow, not an afterthought.','I rebuilt the backend more than once, from Spring Boot to FastAPI to Node.js, as I worked out what the product actually needed.']},
 {id:'coastly',name:'Coastly',tag:'Team project',acc:'#1f8a63',bg:'radial-gradient(120% 90% at 100% 100%,#1f8a63,#0f5a46 55%,#073a2d)',
  summary:'Satellite-backed monitoring of coastal restoration, turned into blockchain carbon credits.',
  meta:[['Role','Integrated the four layers'],['Status','Running on the Polygon Amoy testnet'],['Type','Team project with a research paper']],
  stack:['React','Vite','Node.js','Solidity','ERC-721','Polygon Amoy','Google Earth Engine'],
  lanes:[['Frontend','React and Vite'],['Backend','Node.js'],['ML service','Google Earth Engine'],['Blockchain','Solidity on Polygon']],
  steps:[[0,1,'Register a restoration site'],[1,2,'Request analysis for the site'],[2,2,'Estimate carbon from satellite imagery'],[2,1,'Carbon estimate'],[1,3,'Mint the credit as an ERC-721 token'],[3,0,'Credit appears in the public registry']],
  cap:'How a restoration site becomes a verifiable carbon credit.',
  problem:'Blue carbon projects such as mangrove restoration need monitoring, reporting and verification before their credits can be trusted. Done by hand, that process is slow, costly and hard to audit.',
  approach:'Satellite data and an ML pipeline estimate stored carbon for a site, and each verified result is minted as a unique token on-chain, so anyone can trace a credit back to its source. The system runs as four independently deployed services.',
  role:'I integrated the React frontend, Node backend, smart contracts and ML service so data flows end to end, and co-authored the research paper.',
  learn:['Keeping the four services independent let each be deployed and changed on its own, but it made the contracts between them the hardest part to get right.','Putting credits on-chain gives every credit a public, tamper-evident history.','Working against a testnet kept development free and safe to repeat.']},
 {id:'nightcrew',name:'Night Crew',tag:'In progress',acc:'#ff9f0a',bg:'radial-gradient(120% 90% at 100% 0,#5a3a12,#1d1d1f 62%)',
  summary:'A team of AI agents that fixes safe code-quality issues overnight and opens a pull request only when the fix passes SonarQube.',
  meta:[['Role','Solo, design and build'],['Status','In progress'],['Type','Personal project']],
  stack:['TypeScript','Node.js','Omega agent runtime','Tirion coding agent','SonarQube Cloud','GitHub API','Discord webhooks'],
  lanes:[['Scout','Picks issues'],['Fixer','Writes the fix'],['Gatekeeper','Checks it'],['Reporter','Morning report']],
  steps:[[0,0,'Pull open SonarQube issues, keep only the safe ones'],[0,1,'Next issue in the queue'],[1,1,'New branch, coding agent writes the fix'],[1,2,'Push the branch'],[2,2,'Wait for the SonarQube check'],[2,1,'Failed: one retry, then drop it'],[2,3,'Passed: pull request opened'],[3,3,'Send the morning report: fixed, failed, needs you']],
  cap:'One issue moving through the crew. Every agent saves its progress after each step.',
  problem:'Every codebase collects small quality issues: unused code, missing null checks, minor smells. They are easy to fix but nobody has time, so they pile up until the quality gate starts failing.',
  approach:'Four agents with one job each work through the backlog unattended. Only low-risk issue types are touched, every fix lives on its own branch, and nothing reaches a pull request until SonarQube passes it. A person still reviews and merges.',
  role:'Solo. I designed the agent pipeline and am building it in TypeScript on the Omega agent runtime, with Tirion as the coding agent that writes each fix.',
  wip:'This project is still being built. The approach, architecture and results will be added here once it is complete.',
  learnTitle:'Design decisions.',
  learn:['The quality check is the gate, not the AI. A fix that has not passed SonarQube never becomes a pull request.','Each agent saves its progress after every step, so if the machine restarts mid-run the crew resumes without redoing finished work.','The agents never stop to ask a question. Anything risky or failed is skipped and listed in the report for a person to handle.','Every step writes a timestamped log line, so a whole night of work can be audited in the morning.']}
];

export const EMAIL = "manishslg759@gmail.com";
export const GITHUB = "https://github.com/Manish-S-P";
export const LINKEDIN = "https://www.linkedin.com/in/manish-s-p-99505b1a7";

export const NAV = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#stack", label: "Stack" },
  { href: "/#play", label: "Interests" },
];

export const STATEMENT =
  "I'm a software engineer who builds web applications end to end, with a focus on the parts users never see: clean APIs, sensible data models and systems that hold up in production. Now I’m learning to build with AI, too.";

export const TIMELINE = [
  { when: "Before code", title: "The spark", text: "Anime streaming sites that kept breaking made me want to build better ones." },
  { when: "2023", title: "Started B.Tech CSE", text: "Dayananda Sagar University, Bengaluru. CGPA 8.81 so far." },
  { when: "Oct 2024", title: "First internship", text: "Data Annotator Intern at IITM Pravartak, preparing legal text and speech data for NLP models." },
  { when: "2025", title: "Coastly", text: "Team blockchain platform for blue carbon credits, with a co-authored research paper." },
  { when: "2026", title: "Shipped StashIT", text: "My file-sharing app went live for real users." },
  { when: "2027", title: "Graduating", text: "Looking for SDE roles: full-stack, backend, frontend or forward deployed.", now: true },
];

export const STACK = {
  languages: ["Java", "Python", "JavaScript", "TypeScript", "C"],
  primary: "Java",
  groups: [
    { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite"] },
    { title: "Backend", items: ["Node.js", "Express", "FastAPI", "REST APIs"] },
    { title: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
    { title: "Tools", items: ["Git and GitHub", "Docker", "Postman", "Linux"] },
  ],
  exploring: ["AI and ML", "LLMs", "Spring Boot"],
};

export const INTERESTS = [
  { title: "Yakshagana", img: "/interests/yakshagana.jpg", text: "I have performed this coastal Karnataka dance-drama since childhood: rhythm, costume and live improvisation on stage." },
  { title: "Souls games", img: "/interests/souls.jpg", text: "Die, learn the pattern, try again. Honestly the same loop I use for LeetCode." },
  { title: "Anime and manhwa", img: "/interests/anime.svg", text: "Too many series and never a tracker that works, which is why I am building one." },
  { title: "Drawing", img: "/interests/drawing.svg", text: "Learning to sketch, slowly and with a lot of erasing. It made me fussier about spacing and layout." },
  { title: "Making games", img: "/interests/games.svg", text: "The long-term dream: a game of my own, with a world worth exploring." },
];

/** Home page project cards, in order. Each id matches a case study and a visual in components/ProjectVisual.tsx. */
export const PROJECTS = [
  {
    id: "stashit", name: "StashIT", className: "p1", tag: "Live",
    blurb: "File sharing with no sign-up. Name a stash, set a password, drop in up to 100 MB. It deletes itself when the timer runs out, or right after the first download if you want.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudflare R2"],
  },
  {
    id: "coastly", name: "Coastly", className: "p2", tag: "Team project",
    blurb: "Mangrove conservation meets carbon markets. Satellite data tracks coastal restoration and turns it into verifiable carbon credits on-chain. I tied the four layers together: frontend, backend, smart contracts and the ML service.",
    stack: ["React", "Node.js", "Solidity", "Polygon", "Earth Engine"],
  },
  {
    id: "nightcrew", name: "Night Crew", className: "p5", tag: "In progress",
    blurb: "A team of AI agents that pays down tech debt while you sleep. It picks safe SonarQube issues from a repo, writes each fix, and opens a pull request only after the quality check passes. In the morning you get a report.",
    stack: ["TypeScript", "Node.js", "AI agents", "SonarQube", "GitHub API"],
  },
];
