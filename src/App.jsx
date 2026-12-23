import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/common/Navbar";
import { PathBar, StatusBar } from "./components/common/WorkspaceBars";
import SiteHead from "./components/common/SiteHead";
import Footer from "./components/common/Footer";
import AnimatedSection from "./components/common/AnimatedSection";
import Home from "./pages/Home";

const AdminApp = lazy(() => import("./admin/AdminApp"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const JourneyPage = lazy(() => import("./pages/JourneyPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ComponentsPage = lazy(() => import("./pages/Components"));
const Challenges = lazy(() => import("./pages/Challenges"));
const ChallengeDetails = lazy(() => import("./pages/ChallengeDetails"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PublicRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:id" element={<ProjectDetailPage />} />
      <Route path="/skills" element={<Navigate to="/" replace />} />
      <Route path="/journey" element={<JourneyPage />} />
      <Route path="/things-i-love" element={<Navigate to="/" replace />} />
      <Route path="/testimonials" element={<Navigate to="/" replace />} />
      <Route path="/blog" element={<Challenges />} />
      <Route path="/blog/:slug" element={<ChallengeDetails />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/components" element={<ComponentsPage />} />
    </Routes>
  );
}

function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  return (
    <MotionConfig reducedMotion="user">
      {!isAdmin && <><SiteHead /><Navbar /><PathBar /></>}
      <ScrollToTop />
      <main>
        <Suspense fallback={<p className="page-loading" role="status">Loading page…</p>}>
          {isAdmin ? <AdminApp /> : (
            <div key={pathname} className="page-entrance"><PublicRoutes /></div>
          )}
        </Suspense>
      </main>
      {!isAdmin && <><AnimatedSection><Footer /></AnimatedSection><StatusBar /></>}
    </MotionConfig>
  );
}

export default App;
