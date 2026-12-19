import { Link } from 'react-router-dom';
import studentsImg from '../../assets/home/contact.webp';
import { ArrowRightIcon } from '../ui/icons/ArrowRightIcon';
import { CheckIcon } from '../ui/icons/CheckIcon';

// The three worries parents raise most before a trial: age, teacher quality, being locked in.
const reassurances = [
  'Ages 3 and up, complete beginners welcome',
  'Sydney Conservatorium-trained teachers',
  'No commitment after the trial',
];

// Closing call to action on most pages: a real Eden photo beside the invitation to book.
// Buttons use the Eden green with white text. That is 2.7:1, below WCAG AA, and Yiru chose it on 19 Dec 2026 to keep the brand colour.
export function CTABanner() {
  return (
    <section className="py-10 md:py-12 px-6" aria-labelledby="cta-banner-heading">
      <div
        className="max-w-6xl mx-auto grid lg:grid-cols-2 overflow-hidden rounded-4xl bg-white
                   ring-1 ring-primary/10 shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
      >
        {/* Photo: on top on phones, on the right from desktop up. */}
        <div className="relative h-56 sm:h-80 lg:h-auto lg:min-h-[520px] lg:order-2">
          <img
            src={studentsImg}
            alt="Two young students in party dresses playing a piano duet at Eden Music Academy"
            width={2304}
            height={1536}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[20%_35%]"
          />
        </div>

        {/* Invitation */}
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-12 lg:px-14 lg:py-16 bg-gradient-to-br from-white to-surface/70">
          <h2
            id="cta-banner-heading"
            className="font-display font-bold text-charcoal text-3xl sm:text-4xl xl:text-5xl leading-tight"
          >
            Find Your Voice in Music at Eden
          </h2>

          <p className="mt-4 text-lg text-charcoal/70 leading-relaxed max-w-md">
            Come in for a quick trial lesson, meet your teacher, and see if it feels right.
          </p>

          <ul className="mt-6 space-y-3">
            {reassurances.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base text-charcoal/80">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>

          {/* Side by side on tablets and wide screens; stacked at lg, where the text column is too narrow for both. */}
          <div className="mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 whitespace-nowrap">
            <Link
              to="/enrol"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-transparent bg-primary px-7 py-4 text-base font-semibold text-white
                         shadow-sm transition-colors duration-200 hover:bg-primary/90 cursor-pointer
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Book a Trial Lesson
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border-2 border-primary/30 px-7 py-4 text-base font-semibold text-charcoal
                         transition-colors duration-200 hover:border-primary hover:bg-surface cursor-pointer
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
