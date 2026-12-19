import concertNight from '../assets/programs/orchestra/orchestra1.webp';
import orchestraRehearsal from '../assets/programs/orchestra/orchestra2.webp';
import cellosAndViolins from '../assets/programs/orchestra/orchestra3.webp';
import conductingRehearsal from '../assets/programs/orchestra/orchestra4.webp';
import orchestraInConcert from '../assets/programs/orchestra/orchestra5.webp';
import concertQuartet from '../assets/programs/chamber/chamber1.webp';
import studioQuartet from '../assets/programs/chamber/chamber3.webp';
import pianoDuet from '../assets/programs/chamber/chamber5.webp';
import violinPairRehearsal from '../assets/programs/chamber/chamber6.webp';
import violinWithAccompanist from '../assets/programs/private/private2.webp';
import concertDuo from '../assets/programs/private/private3.webp';
import pianoPerformance from '../assets/programs/private/private5.webp';
import stagePerformance from '../assets/community/community2.webp';
import ensembleRehearsal from '../assets/community/community1.webp';
import awardsPresentation from '../assets/aboutEden/about1.webp';
import awardTrophies from '../assets/home/trialBoookingHero.webp';
import teachersQuartet from '../assets/home/teacherHero.jpg';
import photographingOrchestra from '../assets/team/teamHero.webp';
import studentsAtTable from '../assets/moments/img1.webp';
import violinGroup from '../assets/moments/img2.webp';
import violinPair from '../assets/moments/img3.webp';

export interface GalleryPhoto {
  src: string;
  /** Says what's happening, for screen readers. Not shown on the page. */
  alt: string;
  /** The file's own size, so the grid keeps each photo's space before it loads. */
  width: number;
  height: number;
}

export interface GalleryPerformance {
  /** Used as the section's anchor, e.g. /gallery#eoyp-2026. */
  id: string;
  /** The small label above the title. */
  occasion: string;
  title: string;
  /** One string per paragraph. */
  description: string[];
  photos: GalleryPhoto[];
}

// Real Eden photos only: the concert itself, with the rehearsals and moments from the day mixed in.
const larksFirstFlightPhotos: GalleryPhoto[] = [
  { src: concertNight, alt: 'An Eden Music Academy teacher conducting the student orchestra in concert, seen from the audience', width: 2304, height: 1536 },
  { src: ensembleRehearsal, alt: 'Young cellists and violinists rehearsing side by side in an Eden Music Academy ensemble', width: 1616, height: 1080 },
  { src: teachersQuartet, alt: 'Eden Music Academy teachers performing together as a string quartet at a concert', width: 1536, height: 2304 },
  { src: concertQuartet, alt: 'Four young students performing as a string quartet on stage at an Eden Music Academy concert', width: 2304, height: 1536 },
  { src: studentsAtTable, alt: 'Three young students in concert dresses smiling around a table at Eden Music Academy, one holding her violin', width: 1080, height: 1616 },
  { src: orchestraRehearsal, alt: 'An Eden Music Academy teacher conducting a full student string orchestra at rehearsal', width: 2304, height: 1536 },
  { src: stagePerformance, alt: 'A young violinist performing on stage with a pianist at the grand piano at an Eden Music Academy concert', width: 2304, height: 1536 },
  { src: awardsPresentation, alt: 'Two presenters holding award trophies in front of the Eden Music Academy student orchestra at a concert', width: 1536, height: 2304 },
  { src: studioQuartet, alt: 'A young string quartet rehearsing beside the Eden Music Academy banner', width: 2048, height: 1536 },
  { src: pianoPerformance, alt: 'A young pianist performing on a grand piano at an Eden Music Academy concert', width: 2304, height: 1536 },
  { src: violinGroup, alt: 'A group of young violin students smiling with their instruments at an Eden rehearsal', width: 2304, height: 1536 },
  { src: orchestraInConcert, alt: 'The Eden Music Academy student orchestra performing in concert beside the Eden banner', width: 1616, height: 1080 },
  { src: cellosAndViolins, alt: 'Young cellists and violinists playing together at an Eden Music Academy orchestra rehearsal', width: 2304, height: 1536 },
  { src: awardTrophies, alt: 'Eden Music Academy student award trophies beside bouquets of flowers', width: 2304, height: 1536 },
  { src: violinPairRehearsal, alt: 'Two young violinists in white dresses playing side by side at an Eden Music Academy rehearsal', width: 2304, height: 1536 },
  { src: violinWithAccompanist, alt: 'A young violinist performing with a piano accompanist at an Eden Music Academy concert', width: 2304, height: 1536 },
  { src: conductingRehearsal, alt: 'An Eden Music Academy teacher conducting young string players during an orchestra rehearsal', width: 1616, height: 1080 },
  { src: concertDuo, alt: 'A violinist and pianist performing for an audience at an Eden Music Academy concert', width: 2304, height: 1536 },
  { src: violinPair, alt: 'Two young violinists playing from sheet music, with cellists behind them in an Eden rehearsal', width: 1616, height: 1080 },
  { src: pianoDuet, alt: 'Two young students playing a piano duet side by side', width: 2304, height: 1536 },
  { src: photographingOrchestra, alt: 'Someone in the audience photographing the Eden Music Academy student orchestra at a concert', width: 1616, height: 1080 },
];

// One entry per performance, newest first. Each becomes its own section on /gallery.
export const galleryPerformances: GalleryPerformance[] = [
  {
    id: 'eoyp-2026',
    occasion: '2026 End of Year Performance',
    title: "The Lark's First Flight",
    // The lark was the 2026 theme (dawn, sunrise, gold). The Lark Award is judged against the student's own level.
    description: [
      'Larks sing at first light, so we named our 2026 End of Year Performance after them, a celebration of new beginnings. On Saturday 5 December, our students played the pieces they had worked on all year for their families and friends.',
      "We gave four awards, including the Lark Award, for the student who best played a piece that stretched them. It's judged against each student's own level, so any student can win it.",
    ],
    photos: larksFirstFlightPhotos,
  },
];
