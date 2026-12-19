import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AdminLayout } from './components/layout/AdminLayout';
import { ConversionClickTracker } from './components/ConversionClickTracker';
import { isInternalPath, optOutDevice } from './lib/analytics';

const AboutPage       = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ProgramPage     = lazy(() => import('./pages/ProgramPage').then(m => ({ default: m.ProgramPage })));
const InstrumentsPage = lazy(() => import('./pages/InstrumentsPage').then(m => ({ default: m.InstrumentsPage })));
const TeachersPage    = lazy(() => import('./pages/TeachersPage').then(m => ({ default: m.TeachersPage })));
const ContactPage     = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const EnrolPage       = lazy(() => import('./pages/EnrolPage').then(m => ({ default: m.EnrolPage })));
const ParkingPage     = lazy(() => import('./pages/ParkingPage').then(m => ({ default: m.ParkingPage })));
const StudioPage      = lazy(() => import('./pages/StudioPage').then(m => ({ default: m.StudioPage })));
const TeamPage        = lazy(() => import('./pages/TeamPage').then(m => ({ default: m.TeamPage })));
const GalleryPage     = lazy(() => import('./pages/GalleryPage').then(m => ({ default: m.GalleryPage })));
const PrivacyPage     = lazy(() => import('./pages/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const ThankYouPage    = lazy(() => import('./pages/ThankYouPage').then(m => ({ default: m.ThankYouPage })));
const NotFoundPage    = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));
const ShaderDemoPage  = lazy(() => import('./pages/ShaderDemoPage').then(m => ({ default: m.ShaderDemoPage })));

// Admin pages
const AdminLoginPage         = lazy(() => import('./pages/admin/LoginPage').then(m => ({ default: m.LoginPage })));
const AdminConversationsPage = lazy(() => import('./pages/admin/ConversationsPage').then(m => ({ default: m.ConversationsPage })));
const AdminChatPage          = lazy(() => import('./pages/admin/ChatPage').then(m => ({ default: m.ChatPage })));
const AdminEventsPage        = lazy(() => import('./pages/admin/EventsPage').then(m => ({ default: m.EventsPage })));
const AdminDashboardPage     = lazy(() => import('./pages/admin/DashboardPage').then(m => ({ default: m.DashboardPage })));
const AdminInviteUserPage    = lazy(() => import('./pages/admin/InviteUserPage').then(m => ({ default: m.InviteUserPage })));
const ResetPasswordPage      = lazy(() => import('./pages/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Pages are lazy loaded, so the target may not exist yet
    let attempts = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      if (target || ++attempts >= 30) window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return null;
}

// A device that opens a staff page is a staff device: stop tracking it for good.
function InternalTrafficGuard() {
  const { pathname } = useLocation();
  useEffect(() => { if (isInternalPath(pathname)) optOutDevice(); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <InternalTrafficGuard />
        <ConversionClickTracker />
          <Suspense fallback={null}>
            <Routes>
              {/* Public routes — with navbar/footer */}
              <Route element={<Layout />}>  
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/team" element={<TeamPage />} />
                {/* The old all-programs page is gone: each program has its own page. Old links land on Private Lessons. */}
                <Route path="/programs" element={<Navigate to="/programs/private-lessons" replace />} />
                <Route path="/programs/:slug" element={<ProgramPage />} />
                <Route path="/instruments" element={<InstrumentsPage />} />
                <Route path="/instruments/:slug" element={<InstrumentsPage />} />
                <Route path="/teachers" element={<TeachersPage />} />
                <Route path="/studio" element={<StudioPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/enrol" element={<EnrolPage />} />
                <Route path="/thank-you" element={<ThankYouPage />} />
                <Route path="/parking" element={<ParkingPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Temporary shader demo - no navbar/footer */}
              <Route path="/shader-demo" element={<ShaderDemoPage />} />

              {/* Admin routes - no navbar/footer */}
              <Route path="/admin" element={<AdminLoginPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route element={<AdminLayout />}>
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="/admin/conversations" element={<AdminConversationsPage />} />
                <Route path="/admin/conversations/:id" element={<AdminChatPage />} />
                <Route path="/admin/events" element={<AdminEventsPage />} />
                <Route path="/admin/invite" element={<AdminInviteUserPage />} />
              </Route>
            </Routes>
          </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}
