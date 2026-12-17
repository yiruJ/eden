import type { Testimonial } from '../../data/testimonials';

type TestimonialCardProps = Omit<Testimonial, 'id'>;

export function TestimonialCard({ answer, family, image, imageAlt, imagePosition }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-3xl border border-primary/10 bg-background shadow-sm">
      {/* A real photo taken at the studio does more for trust than any wording, so it leads the card.
          aspect-[3/2] reserves the space before the image loads, so nothing jumps. */}
      <img
        src={image}
        alt={imageAlt}
        className="aspect-[3/2] w-full object-cover"
        style={{ objectPosition: imagePosition }}
        loading="lazy"
        decoding="async"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-8">
        <blockquote className="text-base leading-relaxed text-charcoal/90 sm:text-lg">
          <p>
            &ldquo;
            {answer.map(({ text, highlight }, i) =>
              highlight ? (
                <mark
                  key={i}
                  className="box-decoration-clone rounded-sm bg-primary/15 px-0.5 text-charcoal"
                >
                  {text}
                </mark>
              ) : (
                <span key={i}>{text}</span>
              ),
            )}
            &rdquo;
          </p>
        </blockquote>

        <figcaption className="mt-auto pt-5">
          <p className="border-t border-primary/10 pt-4 font-semibold text-charcoal">{family}</p>
        </figcaption>
      </div>
    </figure>
  );
}
