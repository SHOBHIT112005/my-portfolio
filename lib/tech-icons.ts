// SVG data URL icons for tech stack items on the InfiniteMenu sphere

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function makeTechSvg(bg: string, fg: string, label: string, shape: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <rect width="512" height="512" fill="${bg}" rx="0"/>
    ${shape}
    <text x="256" y="420" text-anchor="middle" font-family="system-ui,sans-serif" font-size="48" font-weight="bold" fill="${fg}" opacity="0.9">${label}</text>
  </svg>`;
}

// Go - gopher-blue speed lines
const goSvg = makeTechSvg(
  "#0f1117",
  "#00ADD8",
  "Go",
  `<g transform="translate(256,200)">
    <circle r="90" fill="#00ADD8" opacity="0.15"/>
    <text x="0" y="28" text-anchor="middle" font-family="system-ui,sans-serif" font-size="86" font-weight="900" fill="#00ADD8">GO</text>
    <line x1="-130" y1="-30" x2="-100" y2="-30" stroke="#00ADD8" stroke-width="8" stroke-linecap="round"/>
    <line x1="-140" y1="0" x2="-100" y2="0" stroke="#00ADD8" stroke-width="8" stroke-linecap="round"/>
    <line x1="-130" y1="30" x2="-100" y2="30" stroke="#00ADD8" stroke-width="8" stroke-linecap="round"/>
  </g>`
);

// C++ - plus signs
const cppSvg = makeTechSvg(
  "#0f1117",
  "#659AD2",
  "C++",
  `<g transform="translate(256,200)">
    <polygon points="0,-95 82,-48 82,48 0,95 -82,48 -82,-48" fill="none" stroke="#659AD2" stroke-width="6" opacity="0.8"/>
    <text x="-10" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="76" font-weight="900" fill="#659AD2">C</text>
    <text x="45" y="20" text-anchor="middle" font-family="system-ui,sans-serif" font-size="52" font-weight="900" fill="#659AD2" opacity="0.75">++</text>
  </g>`
);

// TypeScript - TS in a rounded square
const tsSvg = makeTechSvg(
  "#0f1117",
  "#3178C6",
  "TypeScript",
  `<g transform="translate(256,200)">
    <rect x="-80" y="-80" width="160" height="160" rx="24" fill="#3178C6"/>
    <text x="0" y="22" text-anchor="middle" font-family="system-ui,sans-serif" font-size="80" font-weight="900" fill="#ffffff">TS</text>
  </g>`
);

// React - atom/orbital shape
const reactSvg = makeTechSvg(
  "#0f1117",
  "#61DAFB",
  "React",
  `<g transform="translate(256,220)">
    <ellipse rx="120" ry="45" fill="none" stroke="#61DAFB" stroke-width="6" opacity="0.8"/>
    <ellipse rx="120" ry="45" fill="none" stroke="#61DAFB" stroke-width="6" opacity="0.8" transform="rotate(60)"/>
    <ellipse rx="120" ry="45" fill="none" stroke="#61DAFB" stroke-width="6" opacity="0.8" transform="rotate(-60)"/>
    <circle r="18" fill="#61DAFB"/>
  </g>`
);

// Next.js - N in a circle
const nextSvg = makeTechSvg(
  "#0f1117",
  "#ffffff",
  "Next.js",
  `<g transform="translate(256,200)">
    <circle r="90" fill="none" stroke="#ffffff" stroke-width="5"/>
    <text x="0" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="100" font-weight="900" fill="#ffffff">N</text>
  </g>`
);

// .NET - purple rounded square
const dotnetSvg = makeTechSvg(
  "#0f1117",
  "#8A56E2",
  ".NET",
  `<g transform="translate(256,200)">
    <rect x="-85" y="-85" width="170" height="170" rx="28" fill="#8A56E2" opacity="0.9"/>
    <circle cx="-52" cy="52" r="12" fill="#ffffff"/>
    <text x="14" y="26" text-anchor="middle" font-family="system-ui,sans-serif" font-size="62" font-weight="900" fill="#ffffff">NET</text>
  </g>`
);

// Node.js - hexagon
const nodeSvg = makeTechSvg(
  "#0f1117",
  "#539E43",
  "Node.js",
  `<g transform="translate(256,200)">
    <polygon points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45" fill="#539E43" opacity="0.9"/>
    <text x="0" y="18" text-anchor="middle" font-family="system-ui,sans-serif" font-size="50" font-weight="900" fill="#ffffff">JS</text>
  </g>`
);

// PostgreSQL - database cylinder
const pgSvg = makeTechSvg(
  "#0f1117",
  "#336791",
  "PostgreSQL",
  `<g transform="translate(256,200)">
    <ellipse cx="0" cy="-55" rx="70" ry="30" fill="none" stroke="#336791" stroke-width="6"/>
    <rect x="-70" y="-55" width="140" height="100" fill="none" stroke="#336791" stroke-width="6"/>
    <ellipse cx="0" cy="45" rx="70" ry="30" fill="none" stroke="#336791" stroke-width="6"/>
    <line x1="-70" y1="-15" x2="70" y2="-15" stroke="#336791" stroke-width="4" opacity="0.5"/>
    <line x1="-70" y1="15" x2="70" y2="15" stroke="#336791" stroke-width="4" opacity="0.5"/>
  </g>`
);

// MongoDB - leaf
const mongoSvg = makeTechSvg(
  "#0f1117",
  "#47A248",
  "MongoDB",
  `<g transform="translate(256,200)">
    <path d="M0,-95 C55,-40 55,40 0,95 C-55,40 -55,-40 0,-95 Z" fill="#47A248" opacity="0.85"/>
    <line x1="0" y1="-70" x2="0" y2="95" stroke="#0f1117" stroke-width="7" stroke-linecap="round"/>
  </g>`
);

// Redis - stacked layers
const redisSvg = makeTechSvg(
  "#0f1117",
  "#DC382D",
  "Redis",
  `<g transform="translate(256,200)">
    <polygon points="0,-80 100,-45 0,-10 -100,-45" fill="#DC382D" opacity="0.9"/>
    <polygon points="0,-20 100,15 0,50 -100,15" fill="#DC382D" opacity="0.6"/>
    <polygon points="0,40 100,75 0,110 -100,75" fill="#DC382D" opacity="0.35"/>
  </g>`
);

// Docker - container blocks on a whale line
const dockerSvg = makeTechSvg(
  "#0f1117",
  "#2496ED",
  "Docker",
  `<g transform="translate(256,205)">
    <rect x="-90" y="-10" width="38" height="34" rx="4" fill="#2496ED" opacity="0.85"/>
    <rect x="-46" y="-10" width="38" height="34" rx="4" fill="#2496ED" opacity="0.85"/>
    <rect x="-2" y="-10" width="38" height="34" rx="4" fill="#2496ED" opacity="0.85"/>
    <rect x="-46" y="-50" width="38" height="34" rx="4" fill="#2496ED" opacity="0.6"/>
    <rect x="-2" y="-50" width="38" height="34" rx="4" fill="#2496ED" opacity="0.6"/>
    <path d="M-110,44 Q0,90 100,30" stroke="#2496ED" stroke-width="9" fill="none" stroke-linecap="round"/>
  </g>`
);

// Tailwind - wind waves
const tailwindSvg = makeTechSvg(
  "#0f1117",
  "#38BDF8",
  "Tailwind",
  `<g transform="translate(256,200)">
    <path d="M-90,-20 Q-45,-70 0,-20 Q45,30 90,-20" fill="none" stroke="#38BDF8" stroke-width="10" stroke-linecap="round"/>
    <path d="M-90,25 Q-45,-25 0,25 Q45,75 90,25" fill="none" stroke="#38BDF8" stroke-width="10" stroke-linecap="round" opacity="0.6"/>
  </g>`
);

export const techItems = [
  {
    image: svgToDataUrl(goSvg),
    link: "#",
    title: "Go",
    description: "Gin REST APIs, GORM, concurrency",
  },
  {
    image: svgToDataUrl(cppSvg),
    link: "#",
    title: "C++",
    description: "DSA and competitive programming",
  },
  {
    image: svgToDataUrl(tsSvg),
    link: "#",
    title: "TypeScript",
    description: "Type safety across the stack",
  },
  {
    image: svgToDataUrl(reactSvg),
    link: "#",
    title: "React",
    description: "Components, hooks, RTK Query",
  },
  {
    image: svgToDataUrl(nextSvg),
    link: "#",
    title: "Next.js",
    description: "App Router and server components",
  },
  {
    image: svgToDataUrl(dotnetSvg),
    link: "#",
    title: "ASP.NET Core",
    description: "Blazor Server, EF Core, Dapper",
  },
  {
    image: svgToDataUrl(nodeSvg),
    link: "#",
    title: "Node.js",
    description: "Express REST services",
  },
  {
    image: svgToDataUrl(pgSvg),
    link: "#",
    title: "PostgreSQL",
    description: "Relational schemas and queries",
  },
  {
    image: svgToDataUrl(mongoSvg),
    link: "#",
    title: "MongoDB",
    description: "Document data for fast iteration",
  },
  {
    image: svgToDataUrl(redisSvg),
    link: "#",
    title: "Redis",
    description: "Caching hot paths",
  },
  {
    image: svgToDataUrl(dockerSvg),
    link: "#",
    title: "Docker",
    description: "Compose-based multi-service deploys",
  },
  {
    image: svgToDataUrl(tailwindSvg),
    link: "#",
    title: "Tailwind CSS",
    description: "Utility-first styling",
  },
];
