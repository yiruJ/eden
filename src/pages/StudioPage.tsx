import { SEO } from '../components/SEO';
import { FacilitySection } from '../components/sections/FacilitySection';

export function StudioPage() {
  return (
    <>
      <SEO
        title="Our Studio: Eden Music Academy in Strathfield, Sydney"
        description="Take a look inside Eden Music Academy in Strathfield: a main studio for lessons and ensembles, a piano studio, a practice room for strings, and a lounge where families can wait."
        canonical="/studio"
      />
      <FacilitySection />
    </>
  );
}
