type SkillGroup = {
  id: string;
  category: string;
  items: readonly (string | { name: string; level: "Intermediate" })[];
  evidence?: { label: string; href: string };
};

export const skills = [
  {
    id: "languages",
    category: "Programming Languages",
    items: [
      "JavaScript",
      "TypeScript",
      { name: "Python", level: "Intermediate" },
      "C++",
      "SQL",
    ],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Vite"],
    evidence: { label: "Frontend work at Staqo", href: "#experience" },
  },
  {
    id: "backend",
    category: "Backend Development",
    items: ["Node.js", "Express.js", "Socket.IO", "REST APIs"],
    evidence: {
      label: "Watch Party implementation",
      href: "/projects/watch-party#implementation",
    },
  },
  {
    id: "infrastructure",
    category: "Databases and Infrastructure",
    items: ["Redis", "MongoDB", "Amazon S3"],
    evidence: {
      label: "Redis in Watch Party",
      href: "/projects/watch-party#architecture",
    },
  },
  {
    id: "machine-learning",
    category: "Machine Learning",
    items: [
      "Scikit-learn",
      "XGBoost",
      "Streamlit",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
    evidence: {
      label: "AI Heart Disease Predictor",
      href: "/projects/ai-heart-disease-predictor#architecture",
    },
  },
  {
    id: "tools",
    category: "Developer Tools",
    items: ["Git", "Postman"],
  },
  {
    id: "fundamentals",
    category: "Computer Science Fundamentals",
    items: [
      "Data structures and algorithms",
      "OOP",
      "DBMS",
      "Operating systems",
      "Computer networks",
    ],
    evidence: { label: "DSA practice", href: "#coding" },
  },
] as const satisfies readonly SkillGroup[];
