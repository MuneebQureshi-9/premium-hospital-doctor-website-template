import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import DoctorsDepartments from "./pages/DoctorsDepartments";
import { usePageAnimations } from "./hooks/usePageAnimations";
import { scrollToId } from "./hooks/useActions";

function Shell() {
  const { pathname, state } = useLocation();
  usePageAnimations();
  useEffect(() => {
    const target = (state as { scroll?: string } | null)?.scroll;
    if (target) { const t = setTimeout(() => scrollToId(target), 350); return () => clearTimeout(t); }
    window.scrollTo(0, 0);
  }, [pathname, state]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:p-3">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/doctors" element={<DoctorsDepartments />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return <HashRouter><Shell /></HashRouter>;
}
