import { SectionHeading } from '../ui/SectionHeading';
import { Carousel } from '../ui/Carousel';
import { GoogleRatingBadge } from '../ui/GoogleRatingBadge';
import { TestimonialCard } from './TestimonialCard';
import { testimonials } from '../../data/testimonials';
import { googleReviews } from '../../data/googleReviews';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          tag="Testimonials"
          title="Hear it from other parents"
          subtitle="“How is your child finding Eden Music Academy?”"
          className="mb-10 md:mb-12"
        />

        {/* Phones: swipe left to right, so parents don't scroll past one long card after another.
            Same carousel as the teacher and studio photos. */}
        <Carousel
          className="md:hidden"
          ariaLabel="What Eden parents say"
          hint="Swipe to read more from parents"
          slideClassName="w-[88%]"
          slides={testimonials.map(({ id, family, ...testimonial }) => ({
            key: id,
            label: family,
            content: <TestimonialCard family={family} {...testimonial} />,
          }))}
        />

        {/* Tablet and up: the families sit side by side, so there's nothing to slide. */}
        <ul role="list" className="hidden md:grid md:grid-cols-2 md:gap-8">
          {testimonials.map(({ id, ...testimonial }) => (
            <li key={id}>
              <TestimonialCard {...testimonial} />
            </li>
          ))}
        </ul>

        {/* The Google rating shows these families aren't hand-picked exceptions. */}
        <div className="mt-8 md:mt-10 flex justify-center">
          <GoogleRatingBadge rating={googleReviews.rating} reviewCount={googleReviews.count} />
        </div>
      </div>
    </section>
  );
}
