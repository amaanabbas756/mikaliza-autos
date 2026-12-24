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
import carTopImg from "./assets/car top.webp";
import usercar from "./assets/user car.webp";
import carasembly from "./assets/car asembly.webp";
import usecarlondon from "./assets/use car london.webp";
import redlondon from "./assets/red london.webp";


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
    const redirect = sessionStorage.getItem("redirect");
    if (redirect) {
      sessionStorage.removeItem("redirect");
      window.history.replaceState(null, "", redirect);
      setActivePage(getPageFromPathname());
    }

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

        {/* Section 1: Top Car Dealerships Near Me (Image Left, Text Right) */}
        <section className="bg-white pt-8 pb-16 md:py-16 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-14">
            <div className="w-full">
              <img
                src={carTopImg}
                alt="Top Car Dealerships Near Me"
                className="w-full h-[250px] md:h-[450px] object-cover rounded-2xl shadow-sm"
              />
            </div>

            <div className="text-left">
              <h2 className="text-[28px] sm:text-[32px] font-bold text-[#1a1a1a] mb-5 leading-tight">
                Top Car Dealerships Near Me
              </h2>

              <div className="space-y-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#4b5563]">
                <p>
                  Finding the right car in a busy city like London is important.
                  At Mikaliza Autos, we make it simple to get a reliable vehicle
                  that suits your lifestyle. As one of the top car dealerships
                  near me, we provide quality cars that fit your needs and
                  budget.
                </p>

                <p>
                  We offer a wide selection of used cars in London, giving you
                  plenty of options whether you need a family car, a first car,
                  or something stylish for daily travel. Our goal is to make
                  finding used cars in London easy, affordable, and stress-free.
                </p>

                <p>
                  If you're looking for a trusted car dealership, our Wembley
                  car dealership is here to help. We offer a wide range of
                  affordable used cars and expert guidance so you can drive away
                  with confidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Used Cars For Sale In London (Text Left, Image Right) */}
        <section className="bg-white pt-8 pb-16 md:py-16 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-14">
            <div className="text-left">
              <h2 className="text-[28px] sm:text-[32px] font-bold text-[#1a1a1a] mb-5 leading-tight">
                Used Cars For Sale In London
              </h2>

              <div className="space-y-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#4b5563]">
                <p>
                  Finding reliable used cars for sale in London is simple with
                  MA Cars, one of the top car dealers in Wembley. We provide a
                  wide range of used cars London drivers can count on, from
                  budget-friendly options to premium choices. Whether you're
                  searching for used cars Wembley, Wembley used cars, or nearby
                  deals, our dealership has something for everyone.
                </p>

                <p>
                  At MA Cars, you'll find excellent value, including affordable
                  used cars under 5000. We make sure every vehicle in our stock
                  is carefully checked to give you peace of mind and
                  long-lasting performance. With plenty of options in both used
                  cars for sale Wembley and across London, we're here to help
                  you find the right car at the right price.
                </p>
              </div>
            </div>

            <div className="w-full">
              <img
  src={usecarlondon}
  alt="Used Cars For Sale In London"
  className="w-full h-[250px] md:h-[450px] object-cover rounded-2xl shadow-sm"
/>
            </div>
          </div>
        </section>

        {/* Section 3: Used Cars In Wembley (Image Left, Text Right) */}
        <section className="bg-white pt-8 pb-16 md:py-16 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-14">
            <div className="w-full">
              <img
                src={carasembly}
                alt="Used Cars In Wembley"
                className="w-full h-[250px] md:h-[450px] object-cover rounded-2xl shadow-sm"
              />
            </div>

            <div className="text-left">
              <h2 className="text-[28px] sm:text-[32px] font-bold text-[#1a1a1a] mb-5 leading-tight">
                Used Cars In Wembley
              </h2>

              <div className="space-y-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#4b5563]">
                <p>
                  Looking for used cars in Wembley that are reliable and
                  affordable? MA Cars is among the top car dealers in Wembley,
                  offering a wide range of quality vehicles to match every
                  lifestyle and budget. From family-friendly models to everyday
                  commuters, we have the right car in Wembley for you.
                </p>

                <p>
                  As a trusted car dealership Wembley, we stand out from other
                  used car dealers Wembley by focusing on reliability, value,
                  and customer care. Whether you're browsing for car dealers
                  Wembley, need a dependable Wembley car, or searching for car
                  dealers near me, our team is here to guide you through the
                  process.
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className="bg-white pt-8 pb-16 md:py-16 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-14">
            

            <div className="text-left">
              <h2 className="text-[28px] sm:text-[32px] font-bold text-[#1a1a1a] mb-5 leading-tight">
                Second Hand Cars In London

              </h2>

              <div className="space-y-6 text-[15px] sm:text-[16px] leading-[1.7] text-[#4b5563]">
                <p>  Looking for reliable second hand cars in London? At MA Cars, we specialize in offering quality vehicles that suit every budget and lifestyle. Whether you need a family car, a daily commuter, or something affordable, our wide selection makes it easy to find the right option.</p>



                <p>Drivers searching for a second hand car near me or second hand car sales near me will find great value with us. From budget-friendly choices like second hand cars under 5000 to premium vehicles, we provide transparent deals you can trust.</p>

                <p>As one of the trusted second hand car dealers Wembley London, we make it simple to buy second hand cars in UK with confidence. Our dealership is well-known for reliable second hand cars Wembley and a strong reputation across London.</p>
              </div>
            </div>

<div className="w-full">
              <img
                src={redlondon}
                alt="Used Cars In Wembley"
                className="w-full h-[250px] md:h-[450px] object-cover rounded-2xl shadow-sm"
              />
            </div>

          </div>
        </section>

        <section className="bg-[#f9f9f9] flex items-center gap-5 py-[50px] px-[20px]">
  <div className="bg-[#ba004a] w-[25%] h-[300px] rounded-[10px] py-[50px] px-[20px]">
    <h1>01</h1>
  </div>
  <div className="bg-[#ba004a] w-[25%] h-[300px] rounded-[10px] py-[50px] px-[20px]">
    <h1>02</h1>
  </div>
  <div className="bg-[#ba004a] w-[25%] h-[300px] rounded-[10px] py-[50px] px-[20px]">
    <h1>03</h1>
  </div>
  <div className="bg-[#ba004a] w-[25%] h-[300px] rounded-[10px] py-[50px] px-[20px]">
    <h1>04</h1>
  </div>
</section>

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