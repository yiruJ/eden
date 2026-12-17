import { CardNav } from '../ui/CardNav';
import logo from '../../assets/logo.png';
import { programLinks } from '../../data/programs';

const mobileNavItems = [
  {
    label: 'Get Started',
    bgColor: '#4aaf81',
    textColor: '#ffffff',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'Parking', to: '/parking' },
      { label: 'Policies & Terms', to: '/privacy' },
      { label: 'Book a Trial', to: '/enrol', variant: 'button' as const },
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
    // A dropdown on desktop too, so the "Life at Eden" label shows on every page and hints at the community.
    // Gallery joins this group once its page exists.
    label: 'Life at Eden',
    bgColor: '#E8D5B0',
    textColor: '#1a1a1a',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Teachers', to: '/teachers' },
    ],
    desktopDropdown: true,
  },
];

export function Navbar() {

  return (
    <CardNav
      logo={logo}
      logoAlt="Eden Music Academy"
      items={mobileNavItems}
      baseColor="#EAF2E8"
    />
  );
}
