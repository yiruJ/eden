import { SectionHeading } from '../ui/SectionHeading';
import { FeatureCard } from '../ui/FeatureCard';
import { ProgramTiles } from './ProgramTiles';
// The Korean church banner on the left is blurred in this copy; teachers.webp is the untouched original.
import teachersImg from '../../assets/teachersBlurred.webp';

export function ProgramsStrip() {
  return (
    <section className="py-14 px-6 md:px-3 bg-white">
      {/* Desktop leads with the teachers card, full width, then the programs below it.
          Phones skip it: TeachersPreview shows the teachers as its own section after the programs.
          The teachers' faces sit around the middle of the photo, which the default centre crop keeps. */}
      <div className="hidden md:block mb-3">
        <FeatureCard
          to="/teachers"
          image={teachersImg}
          title="Our Teachers"
          caption="Sydney Conservatorium trained"
          ariaLabel="Meet our teachers"
          // A height, not an aspect ratio: a max-height on an aspect box also caps its width, leaving it short of full width.
          className="h-[clamp(320px,36vw,520px)]"
        />
      </div>

      {/* id="programs" lets other pages link to /#programs. It sits on the programs, not the section,
          so on desktop the link lands on the programs rather than the teachers card above them. */}
      <div id="programs" className="scroll-mt-24">
        <div className="md:hidden max-w-6xl mx-auto">
          <SectionHeading title="Our Programs" className="mb-8 sm:mb-10" />
          <ProgramTiles className="aspect-square rounded-3xl" />
        </div>

        {/* Full width: 2 x 2 on tablets, one row of four from lg up. */}
        <div className="hidden md:block">
          <ProgramTiles layout="row" className="aspect-[3/2] lg:aspect-[16/5] rounded-2xl" />
        </div>
      </div>
    </section>
  );
}
