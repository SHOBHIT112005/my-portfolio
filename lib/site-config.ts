/**
 * Site-wide configuration — edit this file to update your personal details.
 * Every page reads from here, so changing a value here changes it everywhere.
 */

export const siteConfig = {
  // Basic info
  name: "Shobhit Gupta",
  role: "Full Stack Developer",
  location: "Varanasi, India",
  timezone: "IST",
  email: "shobhitgupta200511@gmail.com",
  phone: "+91 80772 26327",
  education: "IIT (BHU) Varanasi",

  // Site metadata
  siteName: "Shobhit Gupta",
  siteUrl: "https://shobhitgupta.vercel.app",
  title: "Shobhit Gupta — Full Stack Developer",
  description:
    "Full stack developer building production web apps with Next.js, Go, and .NET. B.Tech from IIT (BHU) Varanasi. LeetCode Knight, Codeforces Specialist.",
  ogImage: "/og-image.png",

  // Social links
  socials: {
    github: "https://github.com/SHOBHIT112005",
    linkedin: "https://www.linkedin.com/in/shobhit-gupta-4a0b9b258/",
    leetcode: "https://leetcode.com/u/Shin-Tensa-Zangetsu/",
    codeforces: "https://codeforces.com/profile/Jainatic",
  },

  // Headline numbers used across the site
  stats: {
    leetcodeRating: "1980",
    leetcodeRank: "Knight — top 3.5%",
    codeforcesRating: "1422",
    codeforcesRank: "Specialist",
    cgpa: "8.61",
    projects: "7",
  },

  // Navigation
  navLinks: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about" },
  ],
};
