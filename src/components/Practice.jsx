  export default function Practice({ onOpenImportPage }) {
  const imageUrl =
    "https://mikalizaautos.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fservices_image_2.c1142624.webp&w=750&q=75";

  const paragraphs = [
    "Importing a vehicle into the UK requires an IVA (Individual Vehicle Approval) test — a legal DVLA requirement ensuring compliance with UK regulations.",
    "Vehicles manufactured within the last 10 years must submit an IVA certificate during first UK registration.",
    "All of our vehicles undergo IVA testing and are fully registered before being sold, giving you complete peace of mind.",
  ];

  const services = [
    {
      title: "IVA Test Preparation:",
      description: "Support with individual vehicle approval requirements.",
    },
    {
      title: "Vehicle Compliance:",
      description: "Guidance on applicable UK standards.",
    },
    {
      title: "Required Documentation:",
      description: "Help preparing documents for the process.",
    },
    {
      title: "Registration Support:",
      description: "Assistance with the next registration steps.",
    },
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Port Arrival & Customs",
      description:
        "Your vessel docks at Southampton. We clear customs within 24–48 hours, settle duty/VAT, and transport the car to prevent demurrage penalties.",
      badge: "Days 1 – 2",
    },
    {
      step: "02",
      title: "Workshop Conversion",
      description:
        "Our technicians calibrate the speedometer to mph, wire in compliant rear fog lighting, and align headlights for UK roads.",
      badge: "Days 3 – 5",
    },
    {
      step: "03",
      title: "DVSA IVA Inspection",
      description:
        "We present the vehicle at the official test centre. The inspection checks help establish compliance with the applicable UK requirements.",
      badge: "Days 6 – 8",
    },
    {
      step: "04",
      title: "Dvla v5c logbook & plates",
      description:
        "We submit the required documentation for DVLA registration. Once registration is approved, number plates can be fitted and the V5C logbook issued by DVLA.",
      badge: "Road Legal",
    },
  ];

  return (
    <>
      {/* First Section */}
      <section className="py-12 px-5 md:px-12 bg-white text-slate-900">
        <div className="flex flex-col md:flex-row items-start gap-8">
          {/* Left Column (50%) */}
          <div className="w-full md:w-1/2 flex flex-col justify-start space-y-6">
            <div className="space-y-4">
              <span className="inline-block bg-[#04A0FF] text-white text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded">
                VEHICLE COMPLIANCE
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
                IVA Testing Services
              </h2>

              <div className="space-y-3 text-sm md:text-base text-slate-600 leading-relaxed">
                {paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>

              <div className="pt-2 space-y-3">
                {services.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-[#04A0FF] font-bold text-base leading-6">
                      ✓
                    </span>
                    <p className="text-sm md:text-base leading-relaxed">
                      <span className="font-bold text-slate-900">
                        {item.title}
                      </span>{" "}
                      <span className="text-slate-600">{item.description}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="http://localhost:5173/car-selling/import-services"
                className="inline-flex items-center gap-2 bg-[#04A0FF] hover:bg-[#038ce0] text-white text-sm font-semibold px-5 py-3 rounded-lg transition"
              >
                <span>Enquire for IVA Testing</span>
                <span aria-hidden="true">↗</span>
              </a>

             <a
  href="/car-selling/import-services/"
  onClick={(e) => {
    e.preventDefault();
    window.history.pushState({}, "", "/car-selling/import-services");
    window.dispatchEvent(new PopStateEvent("popstate"));
    onOpenImportPage?.();
    window.scrollTo(0, 0);
  }}
  className="inline-flex items-center justify-center border border-[#04A0FF]/40 hover:border-[#04A0FF] text-[#04A0FF] text-sm font-semibold px-5 py-3 rounded-lg transition cursor-pointer"
>
  Contact Our Team
</a>
            </div>
          </div>

          {/* Right Column (50%) */}
          <div className="w-full md:w-1/2 relative rounded-2xl overflow-hidden bg-slate-100">
            <img
              src={imageUrl}
              alt="IVA Testing Services"
              className="w-full h-[360px] md:h-[500px] object-cover block"
            />
          </div>
        </div>
      </section>

      {/* Second Section */}
      <section className="py-12 px-6 bg-white text-slate-900">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-3">
          <h5 className="text-sm font-bold uppercase tracking-wider text-[#07a6e0]">
            The Turnkey Journey
          </h5>
          <h2 className="text-2xl sm:text-3xl md:text-[42px] leading-tight font-extrabold normal-case tracking-tight text-[#000] text-left">
  From Port Discharge to Driving on UK <br className="hidden sm:inline" /> Roads
</h2>
          <p className="text-slate-600 max-w-2xl leading-relaxed">
            How Mikaliza Autos transforms complex international logistics and
            government bureaucracy into a stress-free 4-step experience.
          </p>
        </div>

        {/* 4 Cards Row */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeySteps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 shadow-xs"
            >
              <div>
                <span className="inline-flex items-center justify-center bg-[#04A0FF] text-white text-xs font-bold px-3 py-1 rounded-full">
                  {item.step}
                </span>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6">
                <span className="inline-block bg-[#04A0FF]/12 text-[#04A0FF] text-xs font-semibold px-3 py-1.5 rounded-full">
                  {item.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}