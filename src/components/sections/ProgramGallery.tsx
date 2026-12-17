import { Carousel } from '../ui/Carousel';
import type { ProgramPhoto } from '../../data/programs';

interface ProgramGalleryProps {
  /** The program's name, used for the gallery's accessible label. */
  title: string;
  photos: ProgramPhoto[];
}

/**
 * A program's photos. Phones get the site's swipe carousel: one large photo with the next
 * peeking in, so the page doesn't grow with each photo. From md up, the first photo is
 * large and the rest sit beside it in a 2×2 block, so 5 photos fill the grid exactly.
 */
export function ProgramGallery({ title, photos }: ProgramGalleryProps) {
  return (
    <>
      <Carousel
        className="md:hidden"
        ariaLabel={`Photos of ${title} at Eden Music Academy`}
        hint="Swipe to see more photos"
        slideClassName="w-[88%]"
        slides={photos.map((photo) => ({
          key: photo.src,
          label: photo.label,
          content: <Photo photo={photo} className="aspect-[4/3]" />,
        }))}
      />

      <ul
        role="list"
        aria-label={`Photos of ${title} at Eden Music Academy`}
        className="hidden md:grid grid-cols-4 grid-flow-dense gap-3 lg:gap-4"
      >
        {photos.map((photo, i) => (
          // Small tiles set the row height through their 4:3 shape; the first photo
          // spans two of them each way, so it stays close to 4:3 too.
          <li key={photo.src} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
            <Photo photo={photo} className={i === 0 ? 'h-full' : 'aspect-[4/3]'} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Photo({ photo, className = '' }: { photo: ProgramPhoto; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-charcoal/5 shadow-md ${className}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
    </div>
  );
}
