import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero";
import BestPrice from "./components/BestPrice";
import WhyChooseUs from "./components/WhyChooseUs";
import WhatsAppButton from "./components/WhatsAppButton";
import CompletePeace from "./components/CompletePeace";
import Practice from "./components/Practice";
import ImportRegistrationServices from "./components/ImportRegistrationServices";
import Finance from "./components/Finance";
import Footer from "./components/Footer";

const BASE_PATH = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
const IMPORT_SLUG = `${BASE_PATH}/import-services`;
const FINANCE_SLUG = `${BASE_PATH}/finance`;

function getPageFromPathname() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path.endsWith("/import-services")) {
    return "import-services";
  }
  if (path.endsWith("/finance")) {
    return "finance";
  }
  return "home";
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromPathname);

  useEffect(() => {
    // --- YAHAN ADD KIYA HAI (404 redirect handle karne ke liye) ---
    const redirect = sessionStorage.getItem("redirect");
    if (redirect) {
      sessionStorage.removeItem("redirect");
      window.history.replaceState(null, "", redirect);
      setActivePage(getPageFromPathname());
    }
    // -------------------------------------------------------------

    const handlePopState = () => {
      setActivePage(getPageFromPathname());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openImportPage = () => {
    window.history.pushState({}, "", IMPORT_SLUG);
    setActivePage("import-services");
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    window.history.pushState({}, "", `${BASE_PATH}/`);
    setActivePage("home");
    window.scrollTo(0, 0);
  };

  const goToFinance = () => {
    window.history.pushState({}, "", FINANCE_SLUG);
    setActivePage("finance");
    window.scrollTo(0, 0);
  };

  const footerProps = {
    onOpenImportPage: openImportPage,
    onGoHome: goHome,
    onGoFinance: goToFinance,
  };

  if (activePage === "home") {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-zinc-950 text-white">
        <Navbar
          onOpenImportPage={openImportPage}
          onGoHome={goHome}
          onGoFinance={goToFinance}
        />
        <Hero onGoFinance={goToFinance} onOpenImportPage={openImportPage} />
        <BestPrice />
        <WhyChooseUs />
        <WhatsAppButton />
        <CompletePeace />
        <Practice onOpenImportPage={openImportPage} />
        <Footer {...footerProps} />
      </div>
    );
  }

  if (activePage === "finance") {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-slate-50 text-slate-900 pt-20">
        <Navbar
          onOpenImportPage={openImportPage}
          onGoHome={goHome}
          onGoFinance={goToFinance}
          solid={true}
        />
        <Finance />
        <WhatsAppButton />
        <Footer {...footerProps} />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-slate-900 pt-20">
      <Navbar
        onOpenImportPage={openImportPage}
        onGoHome={goHome}
        onGoFinance={goToFinance}
        solid={true}
      />
      <ImportRegistrationServices />
      <WhatsAppButton />
      <Footer {...footerProps} />
    </div>
  );
}