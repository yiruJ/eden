import { useState } from 'react';
import type { GalleryPhoto } from '../../data/gallery';
import { Lightbox } from '../ui/Lightbox';

interface GalleryGridProps {
  photos: GalleryPhoto[];
  /** Names the list for screen readers, e.g. "Photos from The Lark's First Flight". */
  label: string;
}

/**
 * A masonry grid of one performance's photos. Each photo opens the full-size viewer,
 * which steps through the photos in this grid only.
 */
export function GalleryGrid({ photos, label }: GalleryGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* Masonry: CSS columns keep each photo's own shape, so tall and wide photos sit together without cropping. */}
      <ul role="list" aria-label={label} className="columns-2 gap-3 md:columns-3 md:gap-4">
        {photos.map((photo, index) => (
          <li key={photo.src} className="mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`View larger: ${photo.alt}`}
              className="group block w-full cursor-pointer overflow-hidden rounded-xl bg-charcoal/5
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <img
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]
                           motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox photos={photos} index={openIndex} onClose={() => setOpenIndex(null)} onIndexChange={setOpenIndex} />
    </>
  );
}
