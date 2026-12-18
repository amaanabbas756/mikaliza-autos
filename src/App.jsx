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

const BASE_PATH = "/car-selling";
const IMPORT_SLUG = `${BASE_PATH}/import-services`;
const FINANCE_SLUG = `${BASE_PATH}/finance`;

function getPageFromPathname() {
  if (window.location.pathname.endsWith("/import-services")) {
    return "import-services";
  }
  if (window.location.pathname.endsWith("/finance")) {
    return "finance";
  }
  return "home";
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromPathname);

  useEffect(() => {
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

  return (
    <>
      {activePage === "home" ? (
        <div className="min-h-screen bg-zinc-950 text-white">
          <Navbar
            onOpenImportPage={openImportPage}
            onGoHome={goHome}
            onGoFinance={goToFinance}
          />
          <Hero />
          <BestPrice />
          <WhyChooseUs />
          <WhatsAppButton />
          <CompletePeace />
          <Practice onOpenImportPage={openImportPage} />
        </div>
      ) : activePage === "finance" ? (
        <div className="min-h-screen bg-slate-50 text-slate-900 pt-20">
          <Navbar
            onOpenImportPage={openImportPage}
            onGoHome={goHome}
            onGoFinance={goToFinance}
            solid={true}
          />
          <Finance />
        </div>
      ) : (
        <div className="min-h-screen bg-white text-slate-900 pt-20">
          <Navbar
            onOpenImportPage={openImportPage}
            onGoHome={goHome}
            onGoFinance={goToFinance}
            solid={true}
          />
          <ImportRegistrationServices />
        </div>
      )}
    </>
  );
}