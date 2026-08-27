// ============================================================================
// PROFILE CONFIG — Edit everything about the site's content from this file.
// You should not need to touch any component file to update your info.
// ============================================================================

export const profile = {
  name: "Tushar Chand",
  role: "B.Tech Cybersecurity Student",
  location: "Gurugram, India", // update or remove
  tagline: "Learning systems. Breaking assumptions. Building secure solutions.",
  summary:
    "I'm an undergraduate cybersecurity student building my foundations in security, systems, and software — one project and one CVE writeup at a time. This site tracks where I actually am, not where I'm pretending to be.",
  // Replace with your real photo path if different. Currently pulled from src/assets.
  photo: "tushar.jpeg",
  resumeUrl: "#", // replace with a hosted PDF link when ready
};

export const socials = {
  github: "https://github.com/chandtushar984-boop", // TODO: replace
  linkedin: "https://www.linkedin.com/in/tushar-chand-aa4483381?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_appe", // TODO: replace
  email: "4du2mb0@gmail.com", // TODO: replace
  //twitter: "", // optional — leave blank to hide
};

// status: "solid" | "learning"
export const skills = [
  { name: "Python", category: "Programming", status: "solid" },
  { name: "C++", category: "Programming", status: "learning" },
  { name: "JavaScript", category: "Programming", status: "solid" },
  { name: "HTML", category: "Web", status: "solid" },
  { name: "CSS", category: "Web", status: "solid" },
  { name: "React", category: "Web", status: "learning" },
  { name: "Node.js", category: "Web", status: "learning" },
  { name: "Vite", category: "Web", status: "solid" },
  { name: "SQL / Databases", category: "Data", status: "learning" },
  { name: "Git & GitHub", category: "Tooling", status: "solid" },
  { name: "Linux", category: "Systems", status: "learning" },
  { name: "Networking Fundamentals", category: "Security", status: "learning" },
  { name: "Cybersecurity Fundamentals", category: "Security", status: "learning" },
  { name: "DSA & Problem Solving", category: "Programming", status: "learning" },
];

export const currentlyExploring = [
  {
    title: "Cybersecurity Fundamentals",
    detail: "CIA triad, threat modeling, common attack classes, and the vocabulary that everything else builds on.",
  },
  {
    title: "Web Application Security & Bug Bounty",
    detail: "Working through OWASP Top 10 categories hands-on in lab environments before touching real scopes.",
  },
  {
    title: "Ethical Hacking",
    detail: "Structured practice on platforms like TryHackMe / HackTheBox — recon, enumeration, exploitation basics.",
  },
  {
    title: "Linux & Networking",
    detail: "Comfortable in the shell daily; going deeper into TCP/IP, routing, and network troubleshooting.",
  },
  {
    title: "C / C++ Programming",
    detail: "Building lower-level fluency — memory, pointers, and how software actually behaves under the hood.",
  },
  {
    title: "Python & DSA",
    detail: "Writing tooling and scripts while reinforcing core data structures and algorithms.",
  },
  {
    title: "Malware Analysis & Windows Internals",
    detail: "Early-stage — static analysis basics, PE file structure, and how Windows processes actually work.",
  },
  {
    title: "Web Development",
    detail: "Using React/Node projects like this one to stay sharp on the builder side, not just the breaker side.",
  },
  {
    title: "Open-Source Contribution",
    detail: "Reading real codebases, filing my first issues, and learning contribution workflows before submitting PRs.",
  },
  {
    title: "GSoC Preparation",
    detail: "Researching orgs, reading past accepted proposals, and identifying where I can genuinely contribute.",
  },
];

// status: "Completed" | "In Progress" | "Learning Project"
export const projects = [
  {
    name: "Network Recon Toolkit",
    description:
      "A Python CLI that wraps common reconnaissance steps (port scan, service fingerprint, basic banner grab) into one guided workflow for lab environments.",
    tech: ["Python", "Networking", "Sockets"],
    github: "#",
    demo: "",
    status: "In Progress",
  },
  {
    name: "Vulnerable Web Lab",
    description:
      "A deliberately vulnerable web app I built to practice OWASP Top 10 exploitation and patching cycles in a safe, self-hosted environment.",
    tech: ["Node.js", "Express", "SQL"],
    github: "#",
    demo: "",
    status: "Learning Project",
  },
  {
    name: "Portfolio Website",
    description:
      "This site — a React + Vite portfolio built from scratch to document my cybersecurity and development journey as it happens.",
    tech: ["React", "Vite", "Tailwind CSS"],
    github: "#",
    demo: "",
    status: "Completed",
  },
  {
    name: "Log Anomaly Spotter",
    description:
      "A small Python tool that parses auth logs and flags unusual patterns (repeated failed logins, odd login hours) — a first step into detection logic.",
    tech: ["Python", "Pandas", "Linux"],
    github: "#",
    demo: "",
    status: "Learning Project",
  },
];

// The learning roadmap — a realistic technical progression, not a claim of mastery.
// status: "in-progress" | "upcoming"
export const timeline = [
  {
    stage: "Foundation",
    detail: "Core CS fundamentals, C/C++, and how computers actually work.",
    status: "in-progress",
  },
  {
    stage: "Programming",
    detail: "Python fluency, DSA, and writing tools instead of just scripts.",
    status: "in-progress",
  },
  {
    stage: "Linux & Networking",
    detail: "Shell comfort, TCP/IP, and troubleshooting real network behavior.",
    status: "in-progress",
  },
  {
    stage: "Web Security",
    detail: "OWASP Top 10, secure coding, and how web apps actually break.",
    status: "in-progress",
  },
  {
    stage: "Bug Bounty",
    detail: "Structured lab practice moving toward supervised, real-scope hunting.",
    status: "upcoming",
  },
  {
    stage: "Malware Analysis",
    detail: "Static/dynamic analysis fundamentals and Windows internals.",
    status: "upcoming",
  },
  {
    stage: "Open Source",
    detail: "Consistent contributions, GSoC application, and collaborative dev practice.",
    status: "upcoming",
  },
  {
    stage: "Advanced Security",
    detail: "Reverse engineering, red/blue team depth, and specialization.",
    status: "upcoming",
  },
];

export const goals = [
  { text: "Build strong practical skill in cybersecurity and ethical hacking." },
  { text: "Get proficient in bug bounty and web application security testing." },
  { text: "Learn malware analysis and reverse engineering in depth." },
  { text: "Develop solid knowledge of OS internals, networking, and Windows internals." },
  { text: "Contribute meaningfully to open-source projects on a regular basis." },
  { text: "Apply to and participate in Google Summer of Code." },
  { text: "Build real, working cybersecurity tools — not just tutorials." },
  { text: "Land a cybersecurity internship for practical industry exposure." },
  { text: "Grow a GitHub and technical portfolio that reflects actual work." },
  { text: "Work toward becoming a cybersecurity researcher / security engineer." },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Exploring", href: "#exploring" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Goals", href: "#goals" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];
