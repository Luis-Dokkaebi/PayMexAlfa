interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
}

export function SectionHeader({ index, eyebrow, title, lead }: SectionHeaderProps) {
  return (
    <header className="mb-10 max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">
        <span className="text-muted">{index} /</span> {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink md:text-4xl">{title}</h2>
      {lead ? <p className="mt-4 text-base leading-relaxed text-muted">{lead}</p> : null}
    </header>
  );
}
