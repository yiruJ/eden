import { CTABanner } from '../components/sections/CTABanner';
import { FadeIn } from '../components/ui/FadeIn';
import { PhotoHero } from '../components/ui/PhotoHero';
import { SEO } from '../components/SEO';
import teamHeroImg from '../assets/team/teamHero.webp';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

// The people who run Eden. Teachers have their own page at /teachers.
const team: TeamMember[] = [
  {
    name: 'Yiru Jang',
    role: 'Co-Founder & Director',
    bio: 'Yiru oversees all administration and business operations at Eden, ensuring every student benefits from a high-quality environment and a well-crafted curriculum. His leadership keeps Eden running with purpose and care.',
  },
  {
    name: 'Dylan Lee',
    role: 'Co-Founder & Violin / Viola Teacher',
    bio: 'Dylan\'s dual expertise in violin and viola gives students a rich perspective on string playing and ensemble musicianship.',
  },
  {
    name: 'Elina Baek',
    role: 'Marketing Coordinator',
    bio: 'Elina looks after how Eden shares its news with families, from social media to concert announcements.',
  },
  {
    name: 'Chelsea Kwon',
    role: 'Receptionist',
    bio: 'Chelsea is often the first person families speak to, helping with enquiries, scheduling and anything else they need.',
  },
];

export function TeamPage() {
  return (
    <>
      <SEO
        title="Eden Music Academy: Meet the Team"
        description="Meet the people behind Eden Music Academy in Strathfield, Sydney, from our co-founders to the team who help families every week."
        canonical="/team"
      />

      {/* The photographer's head is 20 to 40% down the photo, so md: shows it from near the top. */}
      <PhotoHero
        as="h1"
        priority
        image={teamHeroImg}
        alt="Photographing the Eden Music Academy student orchestra from the audience at a concert"
        tag="The People Behind Eden"
        title="Meet the Team"
        subtitle="Qualified, passionate, and genuinely invested in your musical growth."
        imagePositionClassName="object-[45%_50%] md:object-[50%_30%]"
        className="md:min-h-[560px] lg:min-h-[620px] md:pt-28"
      />

      <FadeIn direction="up" delay={100}>
        <section className="py-16 px-6 bg-background">
          <div className="max-w-7xl mx-auto">
            <ul role="list" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map(({ name, role, bio }) => (
                <li key={name} className="bg-white rounded-2xl p-6 border border-primary/8 space-y-4">
                  <div>
                    <h2 className="font-display font-bold text-charcoal">{name}</h2>
                    <p className="text-xs text-accent font-semibold uppercase tracking-wider mt-0.5">{role}</p>
                  </div>
                  <p className="text-sm text-charcoal/60 leading-relaxed">{bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </FadeIn>

      <FadeIn direction="up" delay={100}>
        <CTABanner />
      </FadeIn>
    </>
  );
}
