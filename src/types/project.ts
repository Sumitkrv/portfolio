export type ProjectScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

type ProjectExplanation = { title: string; description: string };
type ProjectLink = { label: string; url: string };

export type ProjectArchitecture = {
  title: string;
  description: string;
  lanes: readonly {
    label?: string;
    direction: "forward" | "both";
    steps: readonly [ProjectExplanation, ...ProjectExplanation[]];
  }[];
  note?: string;
  source?: ProjectLink;
};

export type ProjectResults = {
  description: string;
  source: ProjectLink;
  checks?: readonly ProjectExplanation[];
  classification?: {
    comparison: {
      description: string;
      rows: readonly { model: string; accuracy: string }[];
    };
    baseline: {
      description: string;
      metrics: readonly { label: string; value: string }[];
      matrix: {
        actualNegative: readonly [number, number];
        actualPositive: readonly [number, number];
      };
    };
  };
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  featured?: boolean;
  description: string;
  cardFocus: string;
  overview: string;
  problem: string;
  solution: string;
  screenshots: readonly [ProjectScreenshot, ...ProjectScreenshot[]];
  stack: readonly string[];
  features: readonly string[];
  implementation: readonly ProjectExplanation[];
  architecture: ProjectArchitecture;
  contributions?: {
    items: readonly string[];
    source: ProjectLink;
  };
  challenges: readonly ProjectExplanation[];
  limitations: readonly ProjectExplanation[];
  repository?: string;
  demo?: string;
  demoNote?: string;
  credit?: { name: string; url: string };
  results?: ProjectResults;
  disclaimer?: string;
  research?: {
    dataset?: { name: string; url?: string };
    methodology?: string;
    source?: ProjectLink;
  };
};
