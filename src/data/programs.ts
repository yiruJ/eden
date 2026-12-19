import private1 from '../assets/programs/private/private1.webp';
import private2 from '../assets/programs/private/private2.webp';
import private3 from '../assets/programs/private/private3.webp';
import private4 from '../assets/programs/private/private4.webp';
import private5 from '../assets/programs/private/private5.webp';
import chamber1 from '../assets/programs/chamber/chamber1.webp';
import chamber2 from '../assets/programs/chamber/chamber2.webp';
import chamber3 from '../assets/programs/chamber/chamber3.webp';
import chamber4 from '../assets/programs/chamber/chamber4.webp';
import chamber5 from '../assets/programs/chamber/chamber5.webp';
import orchestra1 from '../assets/programs/orchestra/orchestra1.webp';
import orchestra2 from '../assets/programs/orchestra/orchestra2.webp';
import orchestra3 from '../assets/programs/orchestra/orchestra3.webp';
import orchestra4 from '../assets/programs/orchestra/orchestra4.webp';
import orchestra5 from '../assets/programs/orchestra/orchestra5.webp';
import theoryImg from '../assets/programs/musicTheory/musicTheory1.webp';

export interface ProgramPhoto {
  src: string;
  /** Says what's happening, for screen readers. Describe the scene, not who the children are. */
  alt: string;
  /** Short name for the carousel dot, e.g. "Piano duet". */
  label: string;
  /** object-position when the photo is cropped to fit its tile. */
  position?: string;
}

export interface Program {
  /** The program's page is /programs/<slug>. */
  slug: string;
  title: string;
  /** Tagline, description and highlights can be left out while a program's copy isn't written yet:
      the page then shows just its name, photo and enquire button. */
  tagline?: string;
  description?: string;
  highlights?: string[];
  /** The homepage tile photo, and the page photo when there's no gallery. */
  image: string;
  /** Photos for the program page. The first is the large one on desktop; 5 fill the grid exactly.
      Without a gallery, the page shows just `image`. */
  gallery?: ProgramPhoto[];
  /** object-position for the program page photo (4:3). */
  imagePosition?: string;
  /** object-position for the homepage tile (square on phones, 3:2 on desktop). */
  tilePosition?: string;
  /** CSS brightness() for the homepage tile, so the four tiles look equally bright: 1 leaves the photo as it is.
      Measured, not guessed: each value brings the tile's average perceived lightness (CIE L*), as shown with
      its dark wash, to the average of the four. Re-measure all four if a tile photo or its position changes. */
  tileBrightness?: number;
  featured?: boolean;
  /** Shows the private lesson price table under the program. */
  showPricing?: boolean;
  seoTitle: string;
  seoDescription: string;
}

// Shared by the homepage tiles, the navbar Programs menu, the footer and each program's page,
// so names and links can't drift apart. Chamber facts come from Business/Ensemble Lessons.md in eden-context.
export const programs: Program[] = [
  {
    slug: 'private-lessons',
    title: 'Private Lesson',
    tagline: 'One-on-one, at your own pace',
    description:
      "Every lesson is shaped around the student's goals and pace, with a teacher's full attention.",
    highlights: ['All ages & levels welcome', '30, 45 or 60 min lessons', 'Structured term-by-term progression'],
    image: private1,
    gallery: [
      {
        src: private1,
        alt: 'An Eden Music Academy teacher playing violin alongside a young student in a private lesson',
        label: 'Violin lesson',
      },
      {
        src: private2,
        alt: 'A young violinist performing with a piano accompanist at an Eden Music Academy concert',
        label: 'Violin performance',
        position: '70% 50%',
      },
      {
        src: private3,
        alt: 'A violinist and pianist performing for an audience at an Eden Music Academy concert',
        label: 'Concert performance',
      },
      {
        src: private4,
        alt: 'A young violin student playing alongside her teacher from sheet music in a private lesson',
        label: 'Playing together',
        // Tall photo in a wide tile: sit the crop a little low so both heads and both violins stay in.
        position: '50% 55%',
      },
      {
        src: private5,
        alt: 'A young pianist performing on a grand piano at an Eden Music Academy concert',
        label: 'Piano performance',
        position: '60% 50%',
      },
    ],
    tilePosition: '45% 50%',
    tileBrightness: 1.03,
    showPricing: true,
    seoTitle: 'Eden Music Academy: Private Piano, Violin, Viola & Cello Lessons in Sydney',
    seoDescription:
      "One-on-one piano, violin, viola and cello lessons in Strathfield, Sydney, shaped around each student's goals and pace. 30, 45 or 60 minute lessons for all ages and levels.",
  },
  {
    slug: 'chamber',
    title: 'Chamber',
    tagline: 'Music is better together',
    description:
      'Duets and quartets that rehearse together through the term. Teachers group students of a similar level, and we recommend it alongside private lessons.',
    highlights: ['Duets and quartets, matched by level', 'For students who already play', '8-week sessions each term'],
    // The homepage tile: the studio quartet beside the Eden banner. The page keeps chamber1 as its large photo.
    image: chamber3,
    gallery: [
      {
        src: chamber1,
        alt: 'Four young students performing as a string quartet on stage at an Eden Music Academy concert',
        label: 'Concert quartet',
        // Nudged right to keep all four players in frame and less of the wall sign on the left.
        position: '60% 50%',
      },
      {
        src: chamber2,
        alt: 'An Eden Music Academy teacher coaching four young string players through their parts at the studio',
        label: 'Coaching four players',
      },
      {
        src: chamber3,
        alt: 'A young string quartet rehearsing beside the Eden Music Academy banner',
        label: 'Quartet rehearsal',
      },
      {
        src: chamber4,
        alt: 'An Eden Music Academy teacher guiding a violin and cello duo during a rehearsal',
        label: 'Violin and cello duo',
      },
      {
        src: chamber5,
        alt: 'Two young students playing a piano duet side by side',
        label: 'Piano duet',
      },
    ],
    // The quartet spans two thirds of the photo but the narrow desktop tile shows 60% of its width.
    // Nudged left to keep the cellist's face, who looks at the camera; the violinist on the right is in profile.
    tilePosition: '44% 50%',
    tileBrightness: 1.07,
    featured: true,
    seoTitle: 'Eden Music Academy: Chamber Music Groups in Sydney',
    seoDescription:
      'Duets and quartets for students who already play, matched by level and run in 8-week sessions each term at Eden Music Academy, Strathfield, Sydney.',
  },
  {
    slug: 'orchestra',
    title: 'Orchestra',
    // Copy left out until the orchestra program is confirmed.
    image: orchestra2,
    // The big grey wall makes this the brightest of the four tiles, so it comes down.
    tileBrightness: 0.9,
    gallery: [
      {
        src: orchestra2,
        alt: 'An Eden Music Academy teacher conducting a full student string orchestra at rehearsal',
        label: 'Full orchestra rehearsal',
      },
      {
        src: orchestra1,
        alt: 'An Eden Music Academy teacher conducting the student orchestra in concert, seen from the audience',
        label: 'Concert night',
        position: '55% 50%',
      },
      {
        src: orchestra3,
        alt: 'Young cellists and violinists playing together at an Eden Music Academy orchestra rehearsal',
        label: 'Cellos and violins',
      },
      {
        src: orchestra4,
        alt: 'An Eden Music Academy teacher conducting young string players during an orchestra rehearsal',
        label: 'Conducting a rehearsal',
      },
      {
        src: orchestra5,
        alt: 'The Eden Music Academy student orchestra performing in concert beside the Eden banner',
        label: 'Orchestra in concert',
        // Nudged left to keep the Eden banner in frame.
        position: '20% 50%',
      },
    ],
    seoTitle: 'Eden Music Academy: Orchestra in Sydney',
    seoDescription: 'Orchestra at Eden Music Academy in Strathfield, Sydney. Get in touch to find out more.',
  },
  {
    slug: 'music-theory',
    title: 'Music Theory',
    // Copy left out for now.
    image: theoryImg,
    tilePosition: '40% 50%',
    tileBrightness: 1.03,
    seoTitle: 'Eden Music Academy: Music Theory in Sydney',
    seoDescription: 'Music theory at Eden Music Academy in Strathfield, Sydney. Get in touch to find out more.',
  },
];

/** Links for menus: one per program, in the same order as the tiles. */
export const programLinks = programs.map(({ slug, title }) => ({ label: title, to: `/programs/${slug}` }));
