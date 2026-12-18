export default function BestPrice() {
  const features = [
    "Certified Pre-Owned & Inspected",
    "Transparent Financing Options",
    "Hassle-Free Test Drive",
    "Extended Warranty Available",
  ];

  return (
    <section
      id="best-price"
      className="relative w-full bg-[#04A0FF] text-white overflow-hidden py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column: Car Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <img
              src="https://mikalizaautos.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FAudi-White-PNG.db9c6f47.png&w=1200&q=75"
              alt="White Audi Coupe at Mikaliza Autos"
              className="w-full max-w-xl h-auto object-contain drop-shadow-2xl select-none"
            />
          </div>

          {/* Right Column: Heading, Features & Button */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Get The Best Price For Your Next Car
            </h2>

            <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-xl">
              We Are Committed To Providing Our Customers With Exceptional Service,
              Competitive Prices, And A Wide Range Of Vehicle Options.
            </p>

            <ul className="space-y-3.5 pt-1">
              {features.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-medium">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-white/80 text-white shrink-0">
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <a
                href="http://localhost:5173/car-selling/"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-[#000] bg-white hover:bg-zinc-100 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Get Started</span>
                <span aria-hidden="true"></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}