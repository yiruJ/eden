import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface NavDropdownLink {
  label: string;
  to: string;
}

interface NavDropdownProps {
  label: string;
  links: NavDropdownLink[];
}

/**
 * Desktop navbar menu: the label isn't a link, it only opens the list.
 * Opens on hover or click (Enter/Space from the keyboard). Closes when the pointer leaves,
 * focus moves away, Escape is pressed, someone clicks outside, or a link is chosen.
 */
export function NavDropdown({ label, links }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // A mouse user's click usually lands right after hover has already opened the menu,
  // so that first click keeps it open instead of toggling it shut.
  const openedByHover = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const handleClick = () => {
    if (openedByHover.current) {
      openedByHover.current = false;
      setOpen(true);
      return;
    }
    setOpen((o) => !o);
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        window.clearTimeout(closeTimer.current);
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onMouseLeave={() => {
        openedByHover.current = false;
        // A short delay so crossing the gap between the label and the list doesn't close it.
        closeTimer.current = window.setTimeout(() => setOpen(false), 150);
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="desktop-flat-link inline-flex items-center gap-1"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={handleClick}
      >
        {label}
        <ChevronDownIcon
          className={`w-3.5 h-3.5 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {/* pt-3 is an invisible bridge, so the pointer can move from the label to the list without leaving. */}
      <div id={menuId} hidden={!open} className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
        <ul className="min-w-[12rem] rounded-xl border border-primary/15 bg-background p-1.5 shadow-lg">
          {links.map(({ label: linkLabel, to }) => (
            <li key={to}>
              <Link
                to={to}
                onClick={() => setOpen(false)}
                className="block whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal
                           transition-colors duration-200 hover:bg-primary/10 hover:text-[#2f7d5b]
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {linkLabel}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.25} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
