export const portfolio = {
  name: "Sumit Kumar Verma",
  mark: "SKV",
  title: "Software Developer",
  availability: "Open to entry-level roles",
  description:
    "Sumit Kumar Verma is a final-year engineering student at NSUT (2027) and former web development intern at Staqo. View his software projects and resume.",
  email: "sumitkumarverma9650@gmail.com",
  resumeDownloadName: "Sumit-Kumar-Verma-Resume.pdf",
  graduation: "2027",
  institution: "Netaji Subhas University of Technology",
  institutionShort: "NSUT",
  qualification: "B.Tech",
  degree: "Electronics and Communication Engineering",
  primarySkills: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js"],
  solved: "550+",
  hackathon: {
    name: "Code Cubicle 2.0",
    result: "Semifinalist",
    date: "2024-07",
    label: "Jul 2024",
  },
} as const;

export const socialLinks = {
  GitHub: "https://github.com/Sumitkrv",
  LinkedIn: "https://www.linkedin.com/in/sumit-kumar-verma-99450028b",
  LeetCode: "https://leetcode.com/u/sumit_kumar9/",
} as const;

export const code360Profile = "https://www.naukri.com/code360/profile/sumitkrv";

export const navigation = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "coding", label: "Coding" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];
