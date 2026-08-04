import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch about full stack roles or freelance work. Email, LinkedIn, GitHub, and coding profiles - usually replies within 24 hours.",
  openGraph: {
    title: "Contact - Shobhit Gupta",
    description: "Get in touch about full stack roles or freelance work.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
