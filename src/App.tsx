import { useCallback, useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SiteLoader from "./components/SiteLoader";
import FloatingActions from "./components/FloatingActions";
import Home from "./pages/Home";
import About from "./pages/About";
import DoctorsDepartments from "./pages/DoctorsDepartments";
import Departments from "./pages/Departments";
import Appointments from "./pages/Appointments";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import { LanguageProvider } from "./lib/i18n";
import { usePageAnimations } from "./hooks/usePageAnimations";
import { scrollToId } from "./hooks/useActions";

function Shell() {
  const { pathname, state } = useLocation();
  const [siteReady, setSiteReady] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  usePageAnimations();
  const finishLoading = useCallback(() => setSiteReady(true), []);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    if (siteReady) content.removeAttribute("inert");
  }, [siteReady]);

  useEffect(() => {
    const target = (state as { scroll?: string } | null)?.scroll;
    if (target) {
      const t = setTimeout(() => scrollToId(target), 200);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, state]);

  return (
    <>
      {!siteReady && <SiteLoader onFinish={finishLoading} />}
      <div ref={contentRef} className="site-content site-content--ready">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-70 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-medical focus:shadow-lg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/doctors" element={<DoctorsDepartments />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </LanguageProvider>
  );
}
