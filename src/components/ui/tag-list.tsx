export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul role="list" className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-muted/55 px-2 py-1 font-mono text-[.7rem] leading-snug text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
