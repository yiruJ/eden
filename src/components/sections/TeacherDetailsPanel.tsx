import type { Teacher } from './TeacherCard';
import { TeacherDetails } from './TeacherDetails';

interface TeacherDetailsPanelProps {
  id: string;
  open: boolean;
  /** The teacher to show. Kept while the panel closes, so the words stay as it slides shut. */
  teacher: Teacher | null;
  /** Which column (0 = left, 1 = right) the teacher's card is in, for the notch pointing up at it. */
  column: number;
}

/**
 * Phones: the full-width panel under a row of teacher cards. Opening it grows its height from
 * nothing, which pushes the rows below down smoothly; the photos above stay the same size.
 */
export function TeacherDetailsPanel({ id, open, teacher, column }: TeacherDetailsPanelProps) {
  return (
    <div
      id={id}
      role="region"
      aria-label={teacher ? `${teacher.name}'s profile` : undefined}
      className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out
                  motion-reduce:transition-none ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 invisible'
                  }`}
    >
      <div className="overflow-hidden min-h-0">
        {teacher && (
          // The top padding is inside the part that shrinks, so a closed panel leaves no gap.
          <div className="pt-3 pb-1">
            <div className="relative rounded-2xl bg-white border border-primary/15 shadow-sm px-5 pt-5 pb-6">
              <span
                aria-hidden="true"
                className="absolute -top-[7px] w-3 h-3 -translate-x-1/2 rotate-45 bg-white
                           border-l border-t border-primary/15 transition-[left] duration-300 motion-reduce:transition-none"
                style={{ left: column === 0 ? '25%' : '75%' }}
              />
              <p className="text-xl font-display font-bold text-charcoal tracking-tight">{teacher.name}</p>
              <p className="mt-0.5 text-sm font-semibold text-[#2f7d5b]">{teacher.instruments.join(' · ')}</p>
              <TeacherDetails
                bio={teacher.bio}
                highlights={teacher.highlights}
                school={teacher.school ?? 'Sydney Conservatorium of Music'}
                className="pt-4"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
