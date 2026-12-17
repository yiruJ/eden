interface LessonStep {
  title: string;
  body: string;
  /** The same point in fewer words, for the compact homepage version. */
  shortBody: string;
}

const steps: LessonStep[] = [
  {
    title: 'Meet the teacher',
    body: 'You both meet the teacher, who starts by getting to know your child.',
    shortBody: 'They start by getting to know your child.',
  },
  {
    title: 'Try the instrument',
    body: 'Your child tries the instrument and some simple activities. No experience needed, and we have instruments at the studio.',
    shortBody: 'No experience needed. We have instruments at the studio.',
  },
  {
    title: 'Talk about next steps',
    body: 'At the end, the teacher talks with you about how it went and what could come next. There is no commitment to continue.',
    shortBody: 'Hear how it went and what could come next.',
  },
];

const PARENTS_NOTE = 'Parents can stay in the room and watch or wait in the student lounge.';

interface FirstLessonSectionProps {
  /** Shorter version for the homepage: three equal cards, in a row on desktop and stacked on phones.
      The Book a Trial page keeps the full version. */
  compact?: boolean;
}

export function FirstLessonSection({ compact = false }: FirstLessonSectionProps) {
  if (compact) {
    return (
      <section className="py-12 md:py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-6 md:mb-8 text-3xl sm:text-4xl font-display font-bold text-charcoal leading-tight">
            During your first lesson...
          </h2>

          {/* auto-rows-fr makes every card as tall as the tallest, whether they stack (phones) or sit in a row. */}
          <ol className="grid auto-rows-fr gap-3 md:grid-cols-3 md:gap-5">
            {steps.map(({ title, shortBody }, i) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-background p-4 sm:p-5"
              >
                {/* Same Playfair italic numeral as the full version, smaller and centred beside the text.
                    text-box trims the font's built-in space above and below the digit, so it centres on
                    the card by its visible shape. The <ol> already announces the order, so it's hidden
                    from screen readers. */}
                <span
                  className="w-7 shrink-0 font-display italic font-semibold text-4xl leading-none lining-nums tabular-nums text-[#2f7d5b] [text-box:trim-both_cap_alphabetic]"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-display font-bold text-charcoal">{title}</h3>
                  <p className="mt-1 text-charcoal/70 leading-relaxed">{shortBody}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-3 md:mt-5 rounded-2xl bg-surface px-4 py-3 sm:px-5 text-charcoal/70 leading-relaxed">
            {PARENTS_NOTE}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="mb-8 md:mb-10 text-3xl sm:text-4xl font-display font-bold text-charcoal leading-tight">
          During your first lesson...
        </h2>

        <ol>
          {steps.map(({ title, body }, i) => (
            <li key={title} className="grid grid-cols-[2.75rem_1fr] sm:grid-cols-[3.5rem_1fr] gap-x-4 sm:gap-x-6 pb-6 last:pb-0">
              {/* The numeral is the one bold element here: big Playfair italic, no badge around it.
                  The <ol> already announces the order, so it's hidden from screen readers.
                  A deeper shade of the brand green keeps it above 4.5:1 on white.

                  The column is exactly as tall as the card (the row gap is the <li>'s padding), and two equal
                  flex-1 segments sit either side of the numeral, so it's centred on the card. text-box trims
                  the font's built-in space so the my-3/my-4 gaps either side of the numeral are even.
                  The lower line reaches -bottom-6 to cross the row gap and meet the next step's upper line. */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <span className={`mb-3 sm:mb-4 w-px flex-1 ${i > 0 ? 'bg-primary/30' : ''}`} />
                <span className="font-display italic font-semibold text-5xl sm:text-6xl leading-none lining-nums tabular-nums text-[#2f7d5b] [text-box:trim-both_cap_alphabetic]">
                  {i + 1}
                </span>
                <span className="relative mt-3 sm:mt-4 w-px flex-1">
                  {i < steps.length - 1 && <span className="absolute inset-x-0 top-0 -bottom-6 bg-primary/30" />}
                </span>
              </div>
              <div className="min-w-0 rounded-2xl border border-primary/10 bg-background p-5 sm:p-6">
                <h3 className="text-lg font-display font-bold text-charcoal">{title}</h3>
                <p className="mt-2 text-charcoal/70 leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-2xl bg-surface p-6">
          <p className="text-charcoal/70 leading-relaxed">{PARENTS_NOTE}</p>
        </div>
      </div>
    </section>
  );
}
