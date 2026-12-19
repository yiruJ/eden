import { Link } from 'react-router-dom';
import { programs } from '../../data/programs';

interface ProgramTilesProps {
  /** Sets the block's overall shape and corner rounding, e.g. "aspect-square rounded-3xl" on phones. */
  className?: string;
  /** 'grid' is always 2 x 2. 'row' turns into one row of four from lg up, for a full-width strip. */
  layout?: 'grid' | 'row';
}

const layoutClasses: Record<NonNullable<ProgramTilesProps['layout']>, string> = {
  grid: 'grid-cols-2 grid-rows-2',
  row: 'grid-cols-2 grid-rows-2 lg:grid-cols-4 lg:grid-rows-1',
};

/**
 * One block cut into four photo tiles, one per program. The 2px gaps on a white backing
 * draw thin white lines between them. Each tile links straight to its program's page.
 */
export function ProgramTiles({ className = '', layout = 'grid' }: ProgramTilesProps) {
  return (
    <ul
      role="list"
      className={`grid ${layoutClasses[layout]} gap-0.5 overflow-hidden bg-white shadow-md ${className}`}
    >
      {programs.map(({ slug, title, image, tilePosition, tileFit = 'cover' }) => (
        <li key={slug} className="relative min-h-0">
          <Link
            to={`/programs/${slug}`}
            className="group absolute inset-0 block cursor-pointer overflow-hidden bg-charcoal
                       focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white"
          >
            {/* Zoomed out: a blurred, enlarged copy fills the tile behind the whole photo, so there are no empty bars. */}
            {tileFit === 'contain' && (
              <img
                src={image}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover scale-125 blur-xl"
              />
            )}

            {/* Decorative: the program name below is the link's text. */}
            <img
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full ${tileFit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-500
                         group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              style={tilePosition ? { objectPosition: tilePosition } : undefined}
            />

            {/* A light dark wash over the whole photo, deepening at the base so the white name
                stays readable on any photo while the children's faces above stay visible. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"
            />

            <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-5 font-display font-bold text-white text-lg sm:text-xl lg:text-2xl leading-tight">
              {title}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
