import { useEffect, useId, useState } from 'react';
import { TeacherCard, type Teacher } from './TeacherCard';
import { TeacherCompactCard } from './TeacherCompactCard';
import { TeacherDetailsPanel } from './TeacherDetailsPanel';

const DESKTOP_QUERY = '(min-width: 768px)';
const PHONE_COLUMNS = 2;

/**
 * - md and up: 3 full cards a row, with each teacher's details always showing.
 * - Phones: 2 compact cards a row. Under each row sits a full-width panel; tapping a card opens
 *   that teacher's profile in it, and tapping another card moves the profile there.
 */
export function TeacherGrid({ teachers }: { teachers: Teacher[] }) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_QUERY).matches : false
  );
  // Which teacher is open, counting from 0 in the page's order.
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // For each row, the teacher it showed last, so a closing panel keeps its words while it slides shut.
  const [shownInRow, setShownInRow] = useState<Record<number, number>>({});
  const panelIdPrefix = useId();

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (isDesktop) {
    return (
      <div className="grid grid-cols-3 gap-8">
        {teachers.map((teacher) => (
          <TeacherCard key={teacher.name} {...teacher} />
        ))}
      </div>
    );
  }

  const toggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
      return;
    }
    setOpenIndex(index);
    setShownInRow((prev) => ({ ...prev, [Math.floor(index / PHONE_COLUMNS)]: index }));
  };

  const rows: Teacher[][] = [];
  for (let i = 0; i < teachers.length; i += PHONE_COLUMNS) {
    rows.push(teachers.slice(i, i + PHONE_COLUMNS));
  }

  return (
    <div className="space-y-4">
      {rows.map((row, r) => {
        const panelId = `${panelIdPrefix}-row-${r}`;
        const shownIndex = shownInRow[r];
        return (
          <div key={panelId}>
            <div className="grid grid-cols-2 gap-4">
              {row.map((teacher, c) => {
                const index = r * PHONE_COLUMNS + c;
                return (
                  <TeacherCompactCard
                    key={teacher.name}
                    name={teacher.name}
                    instruments={teacher.instruments}
                    image={teacher.image}
                    isOpen={openIndex === index}
                    onToggle={() => toggle(index)}
                    controlsId={panelId}
                  />
                );
              })}
            </div>
            <TeacherDetailsPanel
              id={panelId}
              open={openIndex !== null && Math.floor(openIndex / PHONE_COLUMNS) === r}
              teacher={shownIndex === undefined ? null : teachers[shownIndex]}
              column={shownIndex === undefined ? 0 : shownIndex % PHONE_COLUMNS}
            />
          </div>
        );
      })}
    </div>
  );
}
