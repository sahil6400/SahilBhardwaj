import Reveal from "./Reveal";

export default function SectionHeading({
  fig,
  title,
  note,
}: {
  fig: string;
  title: string;
  note?: string;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="eyebrow">FIG—{fig}</span>
        <span className="hairline flex-1" />
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-paper tracking-tight">
          {title}
        </h2>
        {note && (
          <p className="font-mono text-xs text-paper-faint max-w-xs text-right">
            {note}
          </p>
        )}
      </div>
    </Reveal>
  );
}
