import { CapIcon } from '../ui/icons/CapIcon';
import { ShieldCheckIcon } from '../ui/icons/ShieldCheckIcon';

interface TeacherDetailsProps {
  bio: string;
  highlights: string[];
  school: string;
  className?: string;
}

/** Bio, highlights and credentials. Shown on the desktop card, and in the profile panel on phones. */
export function TeacherDetails({ bio, highlights, school, className = '' }: TeacherDetailsProps) {
  return (
    <div className={`flex flex-col flex-1 space-y-4 ${className}`}>
      <p className="text-sm text-charcoal/60 leading-relaxed flex-1">{bio}</p>

      {highlights.length > 0 && (
        <ul className="space-y-1.5">
          {highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
              <span className="text-xs text-charcoal/65 leading-snug">{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="pt-2 border-t border-primary/8 space-y-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <CapIcon className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-xs font-semibold text-charcoal/75">{school}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
            <ShieldCheckIcon className="w-3.5 h-3.5 text-accent" />
          </div>
          <span className="text-xs font-semibold text-charcoal/75">Working With Children Check</span>
        </div>
      </div>
    </div>
  );
}
