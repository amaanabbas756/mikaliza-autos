import { useEffect, useState } from "react";

export default function Navbar({
  onOpenImportPage,
  onGoHome,
  onGoFinance,
  solid = false,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
  const homeHref = `${base}/`;

  const navLinks = [
    { name: "Home", href: homeHref },
    {
      name: "Import & Registration Services",
      href: `${base}/import-services`,
    },
    { name: "Finance", href: `${base}/finance` },
    { name: "Stock", href: "#stock" },
    { name: "Warranty", href: "#warranty" },
    { name: "About Us", href: "#about" },
    { name: "Blog", href: "#blog" },
    { name: "Contact Us", href: "#contact" },
    { name: "Compare", href: "#compare" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, linkName, closeMobileMenu = false) => {
    if (linkName === "Import & Registration Services" && onOpenImportPage) {
      e.preventDefault();
      if (closeMobileMenu) setMenuOpen(false);
      onOpenImportPage();
      return;
    }

    if (linkName === "Finance" && onGoFinance) {
      e.preventDefault();
      if (closeMobileMenu) setMenuOpen(false);
      onGoFinance();
      return;
    }

    if (linkName === "Home" && onGoHome) {
      e.preventDefault();
      if (closeMobileMenu) setMenuOpen(false);
      onGoHome();
      return;
    }

    if (closeMobileMenu) {
      setMenuOpen(false);
    }
  };

  const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isHomePage =
    normalizedPath === "/" || normalizedPath === (base || "/");

  const isBlue = scrolled || solid || !isHomePage;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 max-w-full transition-all duration-300 ${
        isBlue
          ? "bg-[#04A0FF] text-white shadow-lg"
          : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href={homeHref}
          onClick={(e) => handleLinkClick(e, "Home", false)}
          className="shrink-0"
        >
          <img
            src="https://mikalizaautos.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fheader-logo-2.b289209e.webp&w=1920&q=75"
            alt="Mikaliza Autos Logo"
            className="h-[50px] w-auto max-w-[180px] object-contain"
          />
        </a>

        {/* Desktop Menu */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium capitalize">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.name, false)}
              className="group relative py-1 whitespace-nowrap hover:text-white/90 transition-colors duration-200"
            >
              <span>{link.name}</span>
              <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop Action Button */}
        <div className="hidden xl:flex items-center shrink-0">
          <a
            href="#sell"
            className="capitalize px-5 py-2.5 text-sm font-semibold text-black bg-white hover:bg-zinc-100 rounded-[50px] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            sell a car
          </a>
        </div>

        {/* Mobile / Tablet Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="xl:hidden shrink-0 p-2 rounded-lg text-white hover:bg-white/15 transition text-xl"
          aria-label="Toggle Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {menuOpen && (
        <div className="xl:hidden bg-[#04A0FF] border-t border-white/20 px-4 py-4 space-y-2.5 text-sm text-white shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.name, true)}
              className="block py-1.5 font-medium capitalize hover:translate-x-1 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-3 border-t border-white/20">
            <a
              href="#sell"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center capitalize py-2.5 font-semibold text-black bg-white hover:bg-zinc-100 rounded-[50px] shadow transition"
            >
              sell a car
            </a>
          </div>
        </div>
      )}
    </header>
  );
}