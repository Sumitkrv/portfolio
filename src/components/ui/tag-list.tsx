import { TechnologyIcon } from "@/components/ui/technology-icon";

export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul
      role="list"
      aria-label="Technology stack"
      className="flex flex-wrap gap-1.5"
    >
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 rounded-control border border-line bg-background px-2 py-1 font-mono text-[.72rem] leading-snug text-muted-foreground"
        >
          <TechnologyIcon technology={item} fallback />
          {item}
        </li>
      ))}
    </ul>
  );
}
