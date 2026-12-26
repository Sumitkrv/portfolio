export const portfolio = {
  name: "Sumit Kumar Verma",
  mark: "SKV",
  title: "Software Developer",
  availability: "Open to entry-level software engineering roles",
  summary:
    "I build full-stack web applications with React, Next.js, and Node.js, and use Python for machine learning projects.",
  description:
    "Sumit Kumar Verma is a software developer and NSUT Class of 2027 student. Explore his Staqo internship and projects in full-stack development and machine learning.",
  email: "sumitkumarverma9650@gmail.com",
  resumeDownloadName: "Sumit-Kumar-Verma-Resume.pdf",
  graduation: "2027",
  institution: "Netaji Subhas University of Technology",
  institutionShort: "NSUT",
  degree: "Electronics and Communication Engineering",
  primarySkills: ["React", "Next.js", "Node.js", "TypeScript", "Python"],
  solved: "550+",
  copyright: 2026,
} as const;

export const socialLinks = {
  GitHub: "https://github.com/Sumitkrv",
  LinkedIn: "https://www.linkedin.com/in/sumit-kumar-verma-99450028b",
  LeetCode: "https://leetcode.com/u/sumit_kumar9/",
} as const;

export const navigation = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "coding", label: "Coding" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];
