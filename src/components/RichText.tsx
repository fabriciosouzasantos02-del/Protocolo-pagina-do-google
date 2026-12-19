import { HighlightHeading, RichParagraph } from '../i18n/translations';

export function GoldHeadingText({ data }: { data: HighlightHeading }) {
  return (
    <>
      {data.before}
      {data.em ? <em className="gold-text">{data.em}</em> : null}
      {data.after || ''}
    </>
  );
}

export function RichParagraphBlock({
  paragraphs,
  className = '',
}: {
  paragraphs: RichParagraph[];
  className?: string;
}) {
  return (
    <div className={`space-y-5 text-[16.5px] md:text-[17.5px] leading-[1.72] text-[#c3bdb1] ${className}`}>
      {paragraphs.map((runs, pIdx) => (
        <p key={pIdx}>
          {runs.map((run, rIdx) =>
            run.bold ? (
              <strong key={rIdx} className="font-semibold text-[#ece6dc]">
                {run.text}
              </strong>
            ) : (
              <span key={rIdx}>{run.text}</span>
            )
          )}
        </p>
      ))}
    </div>
  );
}
