import { CTABanner } from '../components/sections/CTABanner';
import { GalleryGrid } from '../components/sections/GalleryGrid';
import { FadeIn } from '../components/ui/FadeIn';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SEO } from '../components/SEO';
import { galleryPerformances } from '../data/gallery';

export function GalleryPage() {
  return (
    <>
      <SEO
        title="Gallery: Student Performances at Eden Music Academy"
        description="Photos from Eden Music Academy's student concerts in Strathfield, Sydney, including The Lark's First Flight, our 2026 End of Year Performance."
        canonical="/gallery"
      />

      <section className="pt-28 pb-6 px-6 bg-background text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="text-5xl lg:text-6xl font-display font-bold text-charcoal leading-tight">Gallery</h1>
          <p className="text-lg text-charcoal/65 leading-relaxed font-light">Photos from our students' performances.</p>
        </div>
      </section>

      {/* One section per performance, newest first: its name, what it was about, then its photos. */}
      {galleryPerformances.map((performance) => (
        <FadeIn key={performance.id} direction="up" delay={100}>
          <section id={performance.id} className="px-6 py-10 md:py-12 bg-background scroll-mt-24">
            <div className="max-w-6xl mx-auto">
              <SectionHeading tag={performance.occasion} title={performance.title} />
              <div className="max-w-2xl mx-auto mt-6 mb-10 space-y-4 text-center text-base md:text-lg text-charcoal/75 leading-relaxed">
                {performance.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <GalleryGrid photos={performance.photos} label={`Photos from ${performance.title}`} />
            </div>
          </section>
        </FadeIn>
      ))}

      <FadeIn direction="up" delay={100}>
        <CTABanner />
      </FadeIn>
    </>
  );
}
