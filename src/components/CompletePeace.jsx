import React from "react";

export default function CompletePeace() {
  const features = [
    "3 Months Warranty included on most of our vehicles from Autoguard Warranties",
    "12 Months free AA Breakdown Cover",
    "Trusted partners with AutoTrader, CarGurus, and PistonHeads",
  ];

  return (
    <section className="bg-[#04A0FF] text-white py-12 md:py-16 px-5 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Column */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            Complete Peace Of Mind When You Buy From Us
          </h2>

          <p className="text-base md:text-lg text-white/90 mb-6">
            We are committed to providing our customers with exceptional
            service, reliable protection, and a wide range of benefits.
          </p>

          <div className="space-y-2.5 mb-8">
            {features.map((item, index) => (
              <p key={index} className="text-sm md:text-base text-white/95">
                  {item}
              </p>
            ))}
          </div>

          <a
  href="#get-started"
  className="inline-flex items-center gap-2 bg-white text-[#04A0FF] font-semibold px-5 py-3 rounded-lg shadow hover:bg-white/90 transition"
>
  Get Started ↗
</a>
        </div>

        {/* Right Column (Image placeholder) */}
       <div className="flex justify-center items-center">
  <img
    src="https://mikalizaautos.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FAA_van_image.a83d89aa.webp&w=828&q=75"
    alt="AA breakdown and warranty van"
    className="w-full max-w-xl h-auto object-contain"
  />
</div>
      </div>
    </section>
  );
}