export type ProjectScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

type ProjectExplanation = { title: string; description: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  featured?: boolean;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  screenshots: readonly [ProjectScreenshot, ...ProjectScreenshot[]];
  stack: readonly string[];
  features: readonly string[];
  implementation: readonly ProjectExplanation[];
  architecture?: {
    title: string;
    description: string;
    steps: readonly ProjectExplanation[];
    source?: { label: string; url: string };
  };
  repository?: string;
  demo?: string;
  credit?: { name: string; url: string };
  outcomes?: string;
  research?: {
    dataset?: { name: string; url?: string };
    methodology?: string;
    metrics?: readonly { label: string; value: string }[];
    figures?: readonly ProjectScreenshot[];
  };
};
