import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react';

export interface LightboxPhoto {
  src: string;
  alt: string;
}

interface LightboxProps {
  photos: LightboxPhoto[];
  /** The photo showing, or null when the viewer is closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

/**
 * Full-screen photo viewer on the native <dialog>: it traps focus, closes on Escape and hands
 * focus back to the photo that opened it. Arrow keys and the side buttons step through the photos.
 */
export function Lightbox({ photos, index, onClose, onIndexChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // The page behind shouldn't scroll while the viewer is open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const step = (by: number) => {
    if (index === null) return;
    onIndexChange((index + by + photos.length) % photos.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  // A click on the dark area around the photo closes it; clicks on the photo or buttons don't.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const photo = index !== null ? photos[index] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      // open:flex, not flex: a closed <dialog> must keep the browser's display:none.
      className="m-0 h-dvh max-h-none w-full max-w-none bg-black/90
                 open:flex flex-col items-center justify-center gap-4 px-4 py-16 sm:px-20"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full
                   text-white/80 transition-colors duration-200 hover:bg-white/10 hover:text-white
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      {photo && (
        <>
          <img
            src={photo.src}
            alt={photo.alt}
            className="max-h-[75dvh] max-w-full rounded-lg object-contain"
          />
          {/* No caption on purpose: the photo speaks for itself. The alt text still describes it to screen readers. */}
          <p className="text-sm text-white/70">
            {(index ?? 0) + 1} / {photos.length}
          </p>
        </>
      )}

      {photos.length > 1 && (
        <>
          <StepButton direction="previous" onClick={() => step(-1)} />
          <StepButton direction="next" onClick={() => step(1)} />
        </>
      )}
    </dialog>
  );
}

function StepButton({ direction, onClick }: { direction: 'previous' | 'next'; onClick: () => void }) {
  const isNext = direction === 'next';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isNext ? 'Next photo' : 'Previous photo'}
      className={`absolute top-1/2 -translate-y-1/2 ${isNext ? 'right-2 sm:right-5' : 'left-2 sm:left-5'}
                  flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white
                  transition-colors duration-200 hover:bg-white/20
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white`}
    >
      <ChevronIcon className={`h-5 w-5 ${isNext ? '' : 'rotate-180'}`} />
    </button>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
