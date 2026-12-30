type Props = { kanji: string; index: string; children: string };

/** Small chapter marker: kanji · number · title. */
export function SectionLabel({ kanji, index, children }: Props) {
  return (
    <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
      <span
        aria-hidden="true"
        className="glass grid size-8 place-items-center rounded-[10px] font-serif text-[15px] text-foreground"
      >
        {kanji}
      </span>
      <span className="tabular-nums">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-border" />
      <span className="font-medium text-foreground">{children}</span>
      <span aria-hidden="true" className="ml-3 h-px flex-1 bg-gradient-to-r from-border to-transparent" />
    </div>
  );
}
