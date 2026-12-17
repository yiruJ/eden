import { Link, useParams } from 'react-router-dom';
import { programs } from '../data/programs';
import { NotFoundPage } from './NotFoundPage';
import { PrivateLessonPricing } from '../components/sections/PrivateLessonPricing';
import { ProgramGallery } from '../components/sections/ProgramGallery';
import { CTABanner } from '../components/sections/CTABanner';
import { FadeIn } from '../components/ui/FadeIn';
import { SEO } from '../components/SEO';

/** One page per program, at /programs/<slug>. The homepage tiles and the navbar Programs menu link here. */
export function ProgramPage() {
  const { slug } = useParams();
  const program = programs.find((p) => p.slug === slug);
  if (!program) return <NotFoundPage />;

  const {
    title,
    tagline,
    description,
    highlights = [],
    image,
    gallery = [],
    imagePosition,
    featured,
    showPricing,
    seoTitle,
    seoDescription,
  } = program;
  const hasCopy = Boolean(description) || highlights.length > 0;
  const hasGallery = gallery.length > 1;

  const enquireLink = (
    <Link
      to="/contact"
      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold text-sm
                 hover:bg-primary/90 transition-colors cursor-pointer
                 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      Enquire about {title}
    </Link>
  );

  const photo = (
    <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg bg-charcoal/5">
      <img
        src={image}
        alt={`${title} at Eden Music Academy`}
        className="w-full h-full object-cover"
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
      />
    </div>
  );

  return (
    <>
      <SEO title={seoTitle} description={seoDescription} canonical={`/programs/${slug}`} />

      {/* Header */}
      <FadeIn direction="up" duration={700}>
        <section className="pt-28 pb-10 px-6 bg-background text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-semibold text-xs uppercase tracking-widest">
              {featured ? 'Highly Recommended' : 'Our Programs'}
            </span>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-charcoal leading-tight">{title}</h1>
            {tagline && <p className="text-xl text-accent font-semibold italic font-display">{tagline}</p>}
          </div>
        </section>
      </FadeIn>

      {/* Photos and details. With a gallery, the photos lead and the details sit underneath.
          A program without copy yet shows just its photos and the enquire button. */}
      <FadeIn direction="up" delay={100}>
        <section className="py-12 md:py-16 px-6 bg-white">
          {hasGallery ? (
            <div className="max-w-6xl mx-auto">
              <ProgramGallery title={title} photos={gallery} />
              {hasCopy ? (
                <div className="mt-8 md:mt-14 grid md:grid-cols-2 gap-6 md:gap-14">
                  <div className="space-y-5">
                    <div className="w-10 h-1 bg-accent rounded-full" />
                    {description && <p className="text-lg text-charcoal/70 leading-relaxed">{description}</p>}
                  </div>
                  <div className="space-y-6 md:pt-6">
                    {highlights.length > 0 && <HighlightList items={highlights} />}
                    {enquireLink}
                  </div>
                </div>
              ) : (
                <div className="mt-8 flex justify-center">{enquireLink}</div>
              )}
            </div>
          ) : hasCopy ? (
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              {photo}
              <div className="space-y-5">
                <div className="w-10 h-1 bg-accent rounded-full" />
                {description && <p className="text-lg text-charcoal/70 leading-relaxed">{description}</p>}
                {highlights.length > 0 && <HighlightList items={highlights} />}
                <div className="pt-2">{enquireLink}</div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-8">
              {photo}
              <div className="flex justify-center">{enquireLink}</div>
            </div>
          )}
        </section>
      </FadeIn>

      {showPricing && (
        <FadeIn direction="up" delay={100}>
          <PrivateLessonPricing />
        </FadeIn>
      )}

      <FadeIn direction="up" delay={100}>
        <CTABanner />
      </FadeIn>
    </>
  );
}

function HighlightList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((h) => (
        <li key={h} className="flex items-center gap-2.5 text-charcoal/75">
          <CheckIcon className="w-4 h-4 text-primary shrink-0" />
          {h}
        </li>
      ))}
    </ul>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}
