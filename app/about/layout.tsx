import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Full stack developer with a B.Tech from IIT (BHU) Varanasi. Go, ASP.NET Core, Next.js, and AI integrations — plus LeetCode Knight and Codeforces Specialist.",
  openGraph: {
    title: "About — Shobhit Gupta",
    description:
      "Full stack developer with a B.Tech from IIT (BHU) Varanasi, building with Go, .NET, and Next.js.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
