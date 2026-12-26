export function SectionLabel({ children }: { children: string }) {
  return (
    <p className="eyebrow mb-3.5 flex items-center gap-2.5 text-accent-strong">
      <span className="h-px w-5 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}
