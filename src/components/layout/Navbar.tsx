import { CardNav } from '../ui/CardNav';
import logo from '../../assets/home/logo.png';
import { programLinks } from '../../data/programs';

const mobileNavItems = [
  {
    label: 'Get Started',
    bgColor: '#4aaf81',
    textColor: '#ffffff',
    links: [
      { label: 'Contact', to: '/contact' },
      // Last in the desktop bar, after the About Us menu; on phones it stays in this card.
      { label: 'Policies & Terms', to: '/privacy', desktopLast: true },
    ],
  },
  {
    // Desktop: a dropdown, the label itself isn't a link. Mobile: a card listing each program.
    // Instruments sits here because it's about what a child can learn.
    label: 'Programs',
    bgColor: '#2C2C2A',
    textColor: '#ffffff',
    links: [...programLinks, { label: 'Instruments', to: '/instruments' }],
    desktopDropdown: true,
  },
  {
    // A dropdown on desktop too, so the "About Us" label shows on every page.
    label: 'About Us',
    bgColor: '#E8D5B0',
    textColor: '#1a1a1a',
    links: [
      { label: 'About Eden', to: '/about' },
      { label: 'Meet the Team', to: '/team' },
      { label: 'Teachers', to: '/teachers' },
      { label: 'Our Studio', to: '/studio' },
    ],
    desktopDropdown: true,
  },
  {
    // Its own link, not part of a menu: desktop shows it after About Us, just before Policies & Terms.
    // Phones give it a full-width row of its own under the cards.
    label: 'Gallery',
    bgColor: '#ffffff',
    textColor: '#1a1a1a',
    links: [{ label: 'Gallery', to: '/gallery' }],
    standalone: true,
  },
];

export function Navbar() {

  return (
    <CardNav
      logo={logo}
      logoAlt="Eden Music Academy"
      items={mobileNavItems}
      baseColor="#EAF2E8"
      ctaLabel="Book a Trial"
      ctaTo="/enrol"
    />
  );
}
