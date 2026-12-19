import { Hero } from '../components/sections/Hero';
import { CommunitySection } from '../components/sections/CommunitySection';
import { Testimonials } from '../components/sections/Testimonials';
import { ProgramsStrip } from '../components/sections/ProgramsStrip';
import { CTABanner } from '../components/sections/CTABanner';
import { ParentQuestions } from '../components/sections/ParentQuestions';
import { SEO } from '../components/SEO';
import { FadeIn } from '../components/ui/FadeIn';

export function HomePage() {
  return (
    <>
      <SEO
        title="Eden Music Academy: Piano, Violin, Viola & Cello Lessons in Sydney"
        description="Expert piano, violin, viola & cello lessons for all ages in Strathfield, Sydney. Sydney Conservatorium-trained teachers. Book a trial lesson today."
        canonical="/"
      />
      {/* No FadeIn: the hero runs its own entrance and scroll animation. */}
      <Hero />
      <FadeIn direction="up" delay={100}>
        <CommunitySection />
      </FadeIn>
      <FadeIn direction="up" delay={100}>
        <ProgramsStrip />
      </FadeIn>
      <FadeIn direction="up" delay={100}>
        <Testimonials />
      </FadeIn>
      <FadeIn direction="up" delay={100}>
        <CTABanner />
      </FadeIn>
      <FadeIn direction="up" delay={100}>
        <ParentQuestions />
      </FadeIn>
    </>
  );
}
