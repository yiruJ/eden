import { Link } from 'react-router-dom';
import logo from '../../assets/home/logo.png';
import { programLinks } from '../../data/programs';

const academyLinks = [
  { label: 'About Eden', to: '/about' },
  { label: 'Meet the Team', to: '/team' },
  ...programLinks,
  { label: 'Instruments', to: '/instruments' },
  { label: 'Teachers', to: '/teachers' },
  { label: 'Our Studio', to: '/studio' },
  { label: 'Gallery', to: '/gallery' },
];

const supportLinks = [
  { label: 'Enrolment Info', to: '/enrol' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Parking', to: '/parking' },
  { label: 'FAQs', to: '/contact#faqs' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Login', to: '/admin' },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-primary/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Four columns need about 1,100px for the email, so tablets get a 2×2 grid instead. */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center" aria-label="Eden Music Academy home">
              <img src={logo} alt="Eden Music Academy" className="h-10 w-auto" />
            </Link>
            <p className="font-display font-bold text-charcoal text-lg tracking-tight">
              Eden Music Academy
            </p>
            <p className="text-charcoal/50 text-sm leading-relaxed">
              Nurturing the next generation of musical talent in Strathfield, Sydney with a focus on artistry and wellbeing.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/edenmusicacademy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Eden Music Academy on Instagram"
                className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/groups/220209953384548/user/61587068586605/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Eden Music Academy on Facebook"
                className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Academy links */}
          <div>
            <h5 className="font-semibold text-charcoal mb-5 text-sm uppercase tracking-wider">Academy</h5>
            <ul className="space-y-3">
              {academyLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-charcoal/60 hover:text-primary transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h5 className="font-semibold text-charcoal mb-5 text-sm uppercase tracking-wider">Support</h5>
            <ul className="space-y-3">
              {supportLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-charcoal/60 hover:text-primary transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-semibold text-charcoal mb-5 text-sm uppercase tracking-wider">Contact</h5>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@edenmusicacademy.com"
                  className="flex items-start gap-3 text-sm text-charcoal/60 hover:text-primary transition-colors duration-200"
                >
                  <MailIcon className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                  {/* <wbr> lets a narrow column break the email at the @ rather than widen the page. */}
                  <span>
                    info<wbr />@edenmusicacademy.com
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+61434144955"
                  className="flex items-start gap-3 text-sm text-charcoal/60 hover:text-primary transition-colors duration-200"
                >
                  <PhoneIcon className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                  +61 434 144 955
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-charcoal/60">
                <LocationIcon className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                shop 24/48 Cooper Street, Strathfield NSW 2135
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-charcoal/40 uppercase tracking-widest">
            © {new Date().getFullYear()} Eden Music Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" />
    </svg>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}
