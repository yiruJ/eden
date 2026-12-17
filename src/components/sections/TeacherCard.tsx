import { TeacherDetails } from './TeacherDetails';
import { TeacherPhoto } from './TeacherPhoto';

export interface Teacher {
  name: string;
  instruments: string[];
  image: string | null;
  bio: string;
  highlights: string[];
  /** Defaults to Sydney Conservatorium of Music */
  school?: string;
}

/** md and up: a full teacher card with the bio, highlights and credentials always showing. Phones use TeacherCompactCard. */
export function TeacherCard({
  name,
  instruments,
  image,
  bio,
  highlights,
  school = 'Sydney Conservatorium of Music',
}: Teacher) {
  return (
    <article
      className="group bg-white rounded-3xl overflow-hidden border border-primary/8
                 shadow-md hover:shadow-2xl hover:-translate-y-1.5
                 transition-all duration-300 flex flex-col"
    >
      <div className="relative overflow-hidden h-[420px]">
        <TeacherPhoto
          name={name}
          image={image}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-4 left-4 flex gap-2">
          {instruments.map((inst) => (
            <span
              key={inst}
              className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm
                         text-charcoal text-xs font-semibold shadow-sm"
            >
              {inst}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col flex-1 px-7 pt-6 pb-7">
        <h2 className="text-2xl font-display font-bold text-charcoal tracking-tight">{name}</h2>
        <TeacherDetails bio={bio} highlights={highlights} school={school} className="pt-4" />
      </div>
    </article>
  );
}
