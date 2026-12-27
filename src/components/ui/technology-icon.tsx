import {
  AppWindow,
  Atom,
  AudioLines,
  Braces,
  ChartNoAxesCombined,
  Cloud,
  CodeXml,
  Database,
  GitBranch,
  Hexagon,
  Layers3,
  Network,
  Paintbrush,
  Send,
  Server,
  TableProperties,
  TreeDeciduous,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Partial<Record<string, LucideIcon>> = {
  JavaScript: Braces,
  TypeScript: Braces,
  Python: Braces,
  "C++": Braces,
  SQL: TableProperties,
  React: Atom,
  "Next.js": Layers3,
  "Tailwind CSS": Paintbrush,
  HTML: CodeXml,
  CSS: Paintbrush,
  Vite: Zap,
  "Node.js": Hexagon,
  "Socket.IO": AudioLines,
  Express: Server,
  "Express.js": Server,
  "REST APIs": Network,
  Redis: Database,
  MongoDB: Database,
  "Amazon S3": Cloud,
  "Scikit-learn": ChartNoAxesCombined,
  XGBoost: TreeDeciduous,
  Streamlit: AppWindow,
  Pandas: TableProperties,
  NumPy: Braces,
  Matplotlib: ChartNoAxesCombined,
  Git: GitBranch,
  Postman: Send,
};

export function TechnologyIcon({
  technology,
  fallback = false,
}: {
  technology: string;
  fallback?: boolean;
}) {
  const Icon = icons[technology] ?? (fallback ? CodeXml : undefined);

  return Icon ? (
    <Icon aria-hidden="true" className="size-3.5 shrink-0 text-accent-strong" />
  ) : null;
}
