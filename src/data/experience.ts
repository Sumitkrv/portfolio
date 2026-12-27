export const internship = {
  organization: "Staqo Software Pvt. Ltd.",
  title: "Web Development Intern",
  location: "Noida",
  period: {
    start: { label: "Jun 2026", dateTime: "2026-06" },
    end: { label: "Jul 2026", dateTime: "2026-07" },
  },
  product: {
    name: "Presence360",
    description: "Employee management platform",
  },
  modules: [
    {
      name: "My Idea",
      contribution: "Developed four pages for submitting and validating ideas.",
    },
    {
      name: "Meeting Scheduler",
      contribution: "Integrated REST APIs with Axios.",
    },
    {
      name: "Configuration Settings",
      contribution: "Developed settings interfaces for employee management.",
    },
  ],
  contributions: [
    "Built frontend components for form submission and input validation.",
    "Implemented image uploads using Amazon S3.",
    "Implemented pagination, debounced search, and filtering.",
  ],
  stack: [
    "Next.js",
    "JavaScript",
    "Tailwind CSS",
    "REST APIs",
    "Axios",
    "Amazon S3",
  ],
} as const;
