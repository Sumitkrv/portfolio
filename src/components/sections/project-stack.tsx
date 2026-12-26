import {
  AppWindow,
  Atom,
  AudioLines,
  Braces,
  ChartNoAxesCombined,
  CodeXml,
  Database,
  Hexagon,
  Server,
  TreeDeciduous,
} from "lucide-react";

const icons = new Map([
  ["React", Atom],
  ["Node.js", Hexagon],
  ["Socket.IO", AudioLines],
  ["Express", Server],
  ["Redis", Database],
  ["Python", Braces],
  ["Scikit-learn", ChartNoAxesCombined],
  ["XGBoost", TreeDeciduous],
  ["Streamlit", AppWindow],
]);

export function ProjectStack({ items }: { items: readonly string[] }) {
  return (
    <ul
      role="list"
      aria-label="Technology stack"
      className="flex flex-wrap gap-1.5"
    >
      {items.map((item) => {
        const Icon = icons.get(item) ?? CodeXml;

        return (
          <li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-background/65 px-2 py-1 font-mono text-[.72rem] leading-snug text-muted-foreground"
          >
            <Icon
              aria-hidden="true"
              className="size-3.5 shrink-0 text-accent-strong"
            />
            {item}
          </li>
        );
      })}
    </ul>
  );
}
