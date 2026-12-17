interface PhotoHeroProps {
  image: string;
  alt: string;
  tag: string;
  title: string;
  subtitle: string;
  /** h1 at the top of a page; h2 for a section further down. */
  as?: 'h1' | 'h2';
  /**
   * object-position classes: the first crops the square photo on phones, the md: one the full-width photo,
   * e.g. "object-[54%_50%] md:object-[54%_100%]". Pick them so people's faces sit above where the text starts.
   */
  imagePositionClassName: string;
  /** md and up: height and top padding. At the top of a page, leave room for the fixed navbar. */
  className?: string;
  /** Load the photo first. Use it only at the top of a page. */
  priority?: boolean;
}

/**
 * A heading block with a photo behind it.
 * - Phones: the photo is a square at the top and fades to black; the text starts 78% of the way
 *   down it and runs on below, so the photo is never hidden behind the text.
 * - md and up: the photo fills the whole block and the text sits at the bottom.
 * Both darken toward the text so white text stays above 4.5:1 contrast.
 */
export function PhotoHero({
  image,
  alt,
  tag,
  title,
  subtitle,
  as: Heading = 'h2',
  imagePositionClassName,
  className = '',
  priority = false,
}: PhotoHeroProps) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-black px-6 pt-[78vw] pb-12 text-center
                  md:flex md:items-end md:pb-16 ${className}`}
    >
      <div className="absolute inset-x-0 top-0 -z-10 aspect-square md:aspect-auto md:inset-0">
        <img
          src={image}
          alt={alt}
          fetchPriority={priority ? 'high' : 'auto'}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full h-full object-cover ${imagePositionClassName}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black
                     md:bg-gradient-to-t md:from-black/90 md:via-black/50 md:to-black/25"
        />
      </div>

      <div className="w-full max-w-3xl mx-auto space-y-5">
        <span
          className="inline-block px-4 py-1 rounded-full bg-white/15 ring-1 ring-white/25 backdrop-blur-sm
                     text-white font-semibold text-xs uppercase tracking-widest"
        >
          {tag}
        </span>
        <Heading
          className={`font-display font-bold text-white leading-tight
                      ${Heading === 'h1' ? 'text-5xl lg:text-6xl' : 'text-4xl lg:text-5xl'}`}
        >
          {title}
        </Heading>
        <p className="text-lg text-white/85 font-light leading-relaxed max-w-xl mx-auto">{subtitle}</p>
      </div>
    </section>
  );
}
