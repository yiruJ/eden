import { Carousel } from '../ui/Carousel';
import { SectionHeading } from '../ui/SectionHeading';
import ensembleRehearsalImg from '../../assets/community/community1.webp';
import concertImg from '../../assets/community/community2.webp';
import familiesImg from '../../assets/moments/img1.webp';

type Pillar = {
  image: string;
  alt: string;
  title: string;
  body: string;
};

// Straight after the hero: what makes Eden an academy rather than a private tutor, which is the friends,
// the performances and the families around them. Ensembles are by invitation once a student is ready, so the copy never says every student joins one.
const pillars: Pillar[] = [
  {
    image: ensembleRehearsalImg,
    alt: 'Young cellists and violinists rehearsing side by side in an Eden Music Academy ensemble',
    title: 'Friends to play with',
    body: 'When they are ready, students are invited into duets, quartets and the Eden Youth Orchestra, playing alongside like-minded musicians',
  },
  {
    image: concertImg,
    alt: 'A young violinist performing with a piano accompanist at an Eden Music Academy concert',
    title: 'A stage to work toward',
    body: 'Students grow in confidence and their love for music when they have a goal to work towards. We have our mid-year and end-of-year concerts, as well as recitals and competitions.',
  },
  {
    image: familiesImg,
    alt: 'Three young students in concert dresses and a smiling adult around a table with a concert program, one girl holding her violin',
    title: 'Families are part of it',
    body: 'Parents can relax in our student lounge during lessons, and concerts bring everyone together to cheer each other’s children on.',
  },
];

export function CommunitySection() {
  return (
    <section className="py-10 md:py-12 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          // Playfair's real bold italic is loaded in index.html, so this isn't a browser-slanted fake.
          title={<>A community that plays <em className="italic">together</em></>}
          subtitle="Private lessons build the skills. Playing with friends and performing for family is what keeps children wanting to play."
          className="mb-10 md:mb-12"
        />

        {/* Mobile: swipeable cards. Desktop: one row of three. */}
        <Carousel
          className="md:hidden"
          ariaLabel="Life at Eden Music Academy"
          // pt-1 pb-4: the strip scrolls sideways, which also clips top and bottom, so this leaves room for the card shadows.
          slideClassName="w-[82%] pt-1 pb-4"
          slides={pillars.map((pillar) => ({
            key: pillar.title,
            label: pillar.title,
            content: <PillarCard pillar={pillar} />,
          }))}
        />
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <PillarCard key={pillar.title} pillar={pillar} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({ pillar }: { pillar: Pillar }) {
  return (
    <article className="h-full overflow-hidden rounded-3xl bg-white shadow-md">
      <img
        src={pillar.image}
        alt={pillar.alt}
        loading="lazy"
        decoding="async"
        className="w-full aspect-[4/3] object-cover"
      />
      <div className="p-6 space-y-2">
        <h3 className="font-display font-bold text-xl text-charcoal leading-snug">{pillar.title}</h3>
        <p className="text-charcoal/70 leading-relaxed">{pillar.body}</p>
      </div>
    </article>
  );
}
