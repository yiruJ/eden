import { ChevronDownIcon } from '../ui/icons/ChevronDownIcon';
import type { Teacher } from './TeacherCard';
import { TeacherPhoto } from './TeacherPhoto';

interface TeacherCompactCardProps extends Pick<Teacher, 'name' | 'instruments' | 'image'> {
  isOpen: boolean;
  onToggle: () => void;
  /** id of the full-width panel under this card's row, which shows the profile. */
  controlsId: string;
}

/**
 * Phones: a half-width card with the photo, name, instruments and a green round button.
 * A tap anywhere on it opens or closes the teacher's profile in the panel under its row.
 */
export function TeacherCompactCard({ name, instruments, image, isOpen, onToggle, controlsId }: TeacherCompactCardProps) {
  return (
    <article
      className={`relative bg-white rounded-2xl overflow-hidden border shadow-md flex flex-col
                  transition-shadow duration-300 ${isOpen ? 'border-primary ring-2 ring-primary' : 'border-primary/8'}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <TeacherPhoto name={name} image={image} />
        {/* The button people see. The tap itself goes to the name button below, which covers the whole card. */}
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 w-10 h-10 rounded-full bg-primary text-white shadow-md
                     flex items-center justify-center"
        >
          <ChevronDownIcon
            className={`w-5 h-5 transition-transform duration-300 motion-reduce:transition-none ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </span>
      </div>

      <div className="flex-1 px-3 pt-3 pb-3.5">
        <h2 className="text-lg font-display font-bold text-charcoal leading-tight">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={controlsId}
            className="text-left cursor-pointer focus-visible:outline-none
                       after:absolute after:inset-0 after:rounded-2xl after:content-['']
                       focus-visible:after:ring-4 focus-visible:after:ring-inset focus-visible:after:ring-primary/60"
          >
            {name}
            <span className="sr-only">, full profile</span>
          </button>
        </h2>
        <p className="mt-1 text-xs font-semibold text-charcoal/60">{instruments.join(' · ')}</p>
      </div>
    </article>
  );
}
