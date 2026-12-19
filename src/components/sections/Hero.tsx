import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { Button } from '../ui/Button';
import heroImg from '../../assets/home/hero.webp';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Each point gets its own slice of the scroll, one after another, starting once the quote has faded out.
const POINT_START = 0.2;
const POINT_STEP = 0.14;
const BUTTONS_START = POINT_START + 3 * POINT_STEP;

/*
 * The homepage entrance, in the order a visitor sees it:
 * 1. On load the orchestra photo settles from a slight zoom to full frame, with Eden's quote over it.
 * 2. As they scroll, the photo stays pinned for just over one screen. Over that distance it zooms in a little and
 *    darkens, and the quote fades out. Then the three points rise in one at a time: the instruments, the ages, the
 *    teachers. Then the buttons. The darkening is what gives the white text its contrast, so each point only
 *    arrives once the photo behind it is dark enough to read it on.
 * 3. With everything shown, the pin holds for a short beat, then releases and the page carries on.
 * With reduced motion turned on, none of that runs: it's a normal full-screen section with everything showing.
 */
export function Hero() {
  const reduceMotion = useReducedMotion() ?? false;

  // The tall track is what the visitor scrolls through while the stage inside it stays stuck to the screen.
  // Progress runs 0 to 1 from the track's top meeting the top of the screen to its bottom meeting the bottom.
  const trackRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  // Copied into a plain motion value so every effect below runs from JavaScript. Fed the scroll value directly,
  // Motion hands the fades to the browser's built-in scroll timeline, which follows the whole page, not this hero,
  // so the text never finished fading in before the hero scrolled away.
  const progress = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, 'change', (p) => progress.set(p));

  const imageScale = useTransform(progress, [0, 1], [1, 1.12]);
  const darken = useTransform(progress, [0, 0.5], [0.1, 0.6]);
  const quoteOpacity = useTransform(progress, [0, 0.16], [1, 0]);
  const quoteY = useTransform(progress, [0, 0.16], [0, -24]);
  const buttonsOpacity = useTransform(progress, [BUTTONS_START, BUTTONS_START + POINT_STEP], [0, 1]);
  const buttonsY = useTransform(progress, [BUTTONS_START, BUTTONS_START + POINT_STEP], [24, 0]);
  // Invisible buttons mustn't catch taps meant for the quote, so they only take taps once mostly shown.
  const buttonsPointer = useTransform(progress, (p) => (p > BUTTONS_START + POINT_STEP / 2 ? 'auto' : 'none'));

  return (
    // The navbar floats over the photo, so the hero starts at the very top of the page.
    // The track is one screen tall plus 110% of a screen of scrolling; lvh is the screen with the phone's
    // address bar hidden, svh with it showing, so the photo always fills the screen whichever is showing.
    <section
      ref={trackRef}
      aria-label="Welcome to Eden Music Academy"
      className={`relative bg-black ${reduceMotion ? '' : 'h-[calc(100lvh+110svh)]'}`}
    >
      <div className="sticky top-0 h-lvh min-h-[520px] overflow-hidden">
        {/* The photo. The outer layer does the one-off settle on load, the inner one the zoom while scrolling. */}
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: EASE_OUT }}
        >
          <motion.img
            src={heroImg}
            alt="Student playing violin in a warm sunlit studio"
            style={{ scale: reduceMotion ? 1 : imageScale }}
            className="h-full w-full object-cover object-[50%_35%] will-change-transform"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>

        {/* Darkens evenly as the visitor scrolls. */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 bg-black"
          style={{ opacity: reduceMotion ? 0.6 : darken }}
        />
        {/* Always darkest along the bottom, where the text sits, and on desktop down the left as well. */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div aria-hidden="true" className="absolute inset-0 hidden lg:block bg-gradient-to-r from-black/55 via-black/15 to-transparent" />

        {/* The text sits within the screen as it is with the address bar showing, so it's never under the bar. */}
        <div className="absolute inset-x-0 top-0 h-svh min-h-[520px] flex flex-col justify-end">
          {/* group: if a keyboard user tabs to the buttons before scrolling, the quote hides and everything else shows at once. */}
          <div className="group relative w-full max-w-7xl mx-auto px-6 pb-10 sm:pb-14 lg:pb-24">
            {/* The quote. With motion it sits over the spot the points will fill and fades out; without, it sits above them. */}
            <motion.div
              style={reduceMotion ? undefined : { opacity: quoteOpacity, y: quoteY }}
              className={
                reduceMotion
                  ? 'max-w-xl mb-8'
                  : // pointer-events-none: once faded it still sits over the buttons, and must never catch their clicks.
                    'pointer-events-none absolute inset-x-6 bottom-10 sm:bottom-14 lg:bottom-24 max-w-xl group-focus-within:!opacity-0'
              }
            >
              {/* Set like a pull quote: Playfair italic, with a large green opening mark hanging above the words. */}
              <h1 className="mt-4 font-display italic font-normal text-white text-[clamp(1.375rem,5.5vw,2rem)] leading-[1.15] text-balance">
                <span aria-hidden="true" className="block font-bold not-italic text-primary text-[2.4em] leading-[0.6] h-[0.45em] -ml-[0.04em]">“</span>
                Eden is Sydney’s home for young musicians
              </h1>
              {!reduceMotion && (
                <div aria-hidden="true" className="mt-8 flex items-center gap-2 text-white/75 text-sm font-medium">
                  <motion.span
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.6, ease: 'easeInOut', repeat: 3, delay: 1.8 }}
                    className="inline-flex"
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </motion.span>
                  Scroll
                </div>
              )}
            </motion.div>

            <div className="max-w-xl space-y-8 lg:space-y-10">
              <ul className="space-y-3 sm:space-y-4">
                <RevealPoint index={0} progress={progress} reduceMotion={reduceMotion} icon={<MusicNoteIcon className="w-4 h-4 text-white" />}>
                  Piano, violin, viola and cello lessons
                </RevealPoint>
                <RevealPoint index={1} progress={progress} reduceMotion={reduceMotion} icon={<PeopleIcon className="w-4 h-4 text-white" />}>
                  Ages 3+
                </RevealPoint>
                <RevealPoint index={2} progress={progress} reduceMotion={reduceMotion} icon={<GraduationCapIcon className="w-4 h-4 text-white" />}>
                  Teachers from the Sydney Conservatorium of Music
                </RevealPoint>
              </ul>

              <motion.div
                style={reduceMotion ? undefined : { opacity: buttonsOpacity, y: buttonsY, pointerEvents: buttonsPointer }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 group-focus-within:!opacity-100 group-focus-within:![transform:none] group-focus-within:![pointer-events:auto]"
              >
                <Link to="/enrol" className="block">
                  {/* Black and white only, no brand green: black fill, white text, white border so it stands out on the
                      dark photo. On hover (or keyboard focus) it fills white with black text and the arrow nudges right:
                      colour and a small move, nothing that resizes it. */}
                  <Button
                    variant="primary"
                    size="lg"
                    className="group/btn w-full sm:w-auto border-2 border-white !bg-charcoal focus:!ring-white hover:!bg-white hover:!text-charcoal focus-visible:!bg-white focus-visible:!text-charcoal"
                  >
                    Book a Trial Lesson
                    <ArrowRightIcon />
                  </Button>
                </Link>
                <Link to="/teachers" className="hidden sm:block">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="!text-white !border-white/35 hover:!border-white/70 backdrop-blur-sm"
                  >
                    Explore Teachers
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface RevealPointProps {
  index: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
  icon: ReactNode;
  children: ReactNode;
}

// One point, fading and rising in over its own slice of the scroll: the first from 0.2 to 0.34, the next from 0.34, and so on.
function RevealPoint({ index, progress, reduceMotion, icon, children }: RevealPointProps) {
  const start = POINT_START + index * POINT_STEP;
  const opacity = useTransform(progress, [start, start + POINT_STEP], [0, 1]);
  const y = useTransform(progress, [start, start + POINT_STEP], [24, 0]);

  return (
    <motion.li
      style={reduceMotion ? undefined : { opacity, y }}
      className="flex items-center gap-3 group-focus-within:!opacity-100 group-focus-within:![transform:none]"
    >
      <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-primary/85 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <span className="font-display text-white text-[clamp(1rem,4vw,1.125rem)] leading-snug">{children}</span>
    </motion.li>
  );
}

function ArrowRightIcon() {
  return (
    <svg className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MusicNoteIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
    </svg>
  );
}

function GraduationCapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  );
}

function PeopleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  );
}
