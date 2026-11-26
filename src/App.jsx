import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import LanguageProvider from "./LanguageProvider";
import Portfolio from "./Portfolio";
import GymSystemAnalysis from "./pages/GymSystemAnalysis";
import JavaCertification from "./pages/JavaCertification";
import FrontendCertification from "./pages/FrontendCertification";
import SalacyberCertification from "./pages/SalacyberCertification";
import KhmerRice from "./pages/KhmerRice";
import SchoolSystem from "./pages/SchoolSystem";
import Chamber from "./pages/Chamber";

// Start each page at the top instead of keeping the previous page's scroll position.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/projects/gym-system-analysis" element={<GymSystemAnalysis />} />
          <Route path="/projects/khmerrice" element={<KhmerRice />} />
          <Route path="/projects/school-system" element={<SchoolSystem />} />
          <Route path="/projects/chamber" element={<Chamber />} />
          <Route path="/certificates/java" element={<JavaCertification />} />
          <Route path="/certificates/frontend" element={<FrontendCertification />} />
          <Route path="/certificates/salacyber" element={<SalacyberCertification />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
