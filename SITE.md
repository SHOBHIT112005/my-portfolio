# Shobhit Gupta — Full Stack Developer

> A dark, editorial developer portfolio with cinematic GSAP animations, a project bento grid, and a 3D tech-stack sphere.

## Brand Identity
- **Personality:** Bold, editorial, dark, engineering-first
- **Color Palette:** Deep black `#08070b` base, lime-green accent `#c4f541`, with red/orange/blue/purple accents per project category
- **Fonts:** Space Grotesk (headings — ultra-bold, geometric) + DM Sans (body — warm, readable)
- **Style:** Dark/light theme toggle, grain texture overlay, code-editor aesthetic with `//` comment labels

## Who this site is for
Shobhit Gupta — B.Tech from IIT (BHU) Varanasi (CGPA 8.61). Full stack developer working in Go, ASP.NET Core, Node.js, React and Next.js. LeetCode Knight (peak 1980, top 3.5%), Codeforces Specialist (peak 1422). Available to start immediately, open to SDE roles and freelance work.

## Pages
- **Homepage** (`/`) — Contact details and status at the very top, giant "SHOBHIT / GUPTA / FULL STACK DEV" name reveal, tech marquee, project bento grid, tech-stack sphere with track record, FAQ, footer CTA
- **About** (`/about`) — Editorial page with text-stroke hero, bio with real career story, expertise bento grid, journey timeline (2022–2026), personal-details cards
- **Contact** (`/contact`) — Split hero, email/availability/response bento cards, links to GitHub, LinkedIn, LeetCode and Codeforces, "have a project?" section

## Projects Shown
Data lives in `lib/projects.ts`. Currently 7 projects — the 3 from the résumé plus 4 more pulled from GitHub:

1. **TechNest** — Next.js 16 + Go (Gin) e-commerce with Stripe, Redis, Docker *(featured, has image; the title links to the live site at tech-nest-alpha.vercel.app)*
2. **Cognito** — React 19 + Node.js + MongoDB AI learning platform *(featured, has image)*
3. **Asset Management App** — Blazor Server / .NET 10 enterprise app with a Gemini admin agent
4. **Gambare Companion** — Live2D AI coding companion extension for VS Code *(logo artwork, shown uncropped)*
5. **Productivity Guardian** — offline-first C# Windows productivity app
6. **Apple iPhone Website** — React + Three.js + GSAP 3D product page *(has a screenshot)*
7. **Sorting Visualizer** — C++/SFML algorithm visualiser *(has a screenshot)*

## Components
- **Navbar** — Fixed, transparent → glass on scroll. Bento-grid SVG logo with his name, mini marquee, nav links (Work, About), sun/moon theme toggle, contact button, mobile hamburger menu
- **ThemeProvider** — Dark/light context with localStorage persistence
- **HeroSection** — Full-viewport hero. Identity bar at the top (availability, college, email, phone), giant 3-line name reveal, scroll-driven scale-out, rotating geometric graphic, LeetCode peak-rating counter
- **Marquee** — Dual-row infinite scroll of his real stack (Go, C++, ASP.NET Core, Redis, …)
- **BentoGrid** — The projects section (`#work`). 12-column grid: large featured project card, profile card, competitive-programming card, second featured project, numbers card, then the remaining projects. Every project card shows its category label (Full Stack, Frontend, Desktop, …) beside the title and its tech-stack tags at the end of the description
- **ToolsShowcase** — WebGL 3D sphere of his stack (Go, C++, TypeScript, React, Next.js, .NET, Node, PostgreSQL, MongoDB, Redis, Docker, Tailwind) plus a "Track record" list: OnePV role, degree, LeetCode, Codeforces, contest ranks, testing coverage
- **InfiniteMenu** — WebGL2 sphere with drag-to-rotate and snap-to-nearest
- **FAQ** — Sticky title on the left, accordion of recruiter-style questions on the right
- **Footer** — Giant "LET'S BUILD." CTA, email + GitHub buttons, social row
- **SmoothScroll** — GSAP ScrollTrigger lifecycle manager

## Libraries
- **GSAP + ScrollTrigger** — All animations (entrance reveals, scroll parallax, stagger sequences)
- **gl-matrix** — WebGL matrix math for the 3D sphere
- **Next.js 16** App Router, **Tailwind CSS v4**

## Animation Details
Every animation from the original design is intact:
- Hero name: fade-in entrance, scroll-driven scale + fade out
- Bento cards: alternating `rotateY` 3D entrance on scroll
- Marquee: dual-direction infinite scroll, words light up on hover
- Section titles: staggered slide-in with the oversized first/last letter treatment
- Footer CTA: 3D perspective reveal
- FAQ: animated accordion height, plus icon rotates to X
- Ping dots on "Open to work", shimmer on the competitive-programming card, rotating hero rings

## Recent Changes
- Jul 31, 2026: Corrected the LeetCode and Codeforces profile links to the real accounts (`Shin-Tensa-Zangetsu` and `Jainatic`) — updates everywhere they appear: footer, contact page, and the coding-practice card on the homepage
- Jul 31, 2026: Moved each project's category label from the image corner to beside the project title, and added tech-stack tags to the end of every project description (all 7 cards, not just the two featured ones)
- Jul 31, 2026: Swapped in real artwork — `technest.png` on the big TechNest card, `apple-iphone.png` on the Apple iPhone card, `gambare.png` on Gambare Companion, `sorting-visualizer.png` on Sorting Visualizer. Smaller project cards now show an image when one is set and fall back to the tinted block when it isn't
- Jul 31, 2026: Softened the light theme (warm off-white `#ebe8e1` instead of near-white, darker green accent so small text is readable), widened the navbar info strip so it fills the space between the logo and the links, added a "Live" link on the TechNest title pointing at the deployed site, and corrected all wording from "final-year student" to "B.Tech from IIT (BHU)" — FAQ questions are now phrased in the first person
- Jul 31, 2026: Converted the template into Shobhit Gupta's personal portfolio — real name, contact details and stats at the top of the homepage; blog section removed entirely (pages, data, nav links, sitemap entries); blog cards replaced with a 7-project showcase; tech sphere, marquee, FAQ, About and Contact pages rewritten with real résumé content; all animations preserved

## How to Customize
- **Update your details:** Everything personal (name, email, phone, socials, stats) lives in `lib/site-config.ts` — change it once and it updates across every page
- **Add or edit a project:** Add an entry to the array in `lib/projects.ts`. Set `featured: true` and an `image` path for the big picture cards; leave both out and it renders as a tinted card automatically. Add a `live:` URL and the project title becomes a link to the deployed site with a "Live" badge
- **Change the track record list:** Edit `milestones` at the top of `components/ToolsShowcase.tsx`
- **Change the FAQ answers:** Edit the `faqs` array at the top of `components/FAQ.tsx`
- **Change the timeline or bio:** Edit `app/about/page.tsx`
- **Toggle theme:** Click the sun/moon icon in the navbar — the choice is saved automatically
- **Change colors:** Edit the CSS variables at the top of `app/globals.css`
- **Swap images:** Replace the files in `public/images/` — `portrait.webp` is your photo, `technest.png` and `apple-iphone.png` are project screenshots, `project-2.webp` is still a placeholder on the Cognito card
