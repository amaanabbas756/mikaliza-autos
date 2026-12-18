import { useState } from "react";
import heroBg from "../assets/carimage(26).webp";

export default function ImportRegistrationServices() {
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleEstimateSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    formData.append("access_key", "58fd9503-0f97-437e-b7c8-c1e753125b90");
    formData.append("subject", "New Custom Clearance & Duty Estimate Request");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatusMessage({
          type: "success",
          text: "Thank you! Your estimate request has been sent. We will reply within 15 mins.",
        });
        formElement.reset();
      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero & Estimate Form Section */}
      <section className="relative overflow-hidden min-h-[500px] pt-28 pb-16">
        <img
          src={heroBg}
          alt="Import and registration services background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Side: Heading, Description, Stats & Badges */}
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
                Customs Clearance, IVA Testing &amp; DVLA Registration Services
              </h2>

              <div className="text-white max-w-2xl leading-relaxed">
                <p className="text-base sm:text-lg">
                  From all over UK docks to official UK registration plates. We
                  handle all HMRC customs declarations, VAT &amp; duty
                  settlements, IVA testing, MOT and V5C Logbook DVLA
                  registration without delays or demurrage stress.
                </p>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 bg-zinc-950/80 border border-white/15 rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                <div className="p-4">
                  <div className="text-2xl font-bold">1,450+</div>
                  <div className="text-xs text-white/75 mt-1">
                    Vehicles Cleared
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold">99.4%</div>
                  <div className="text-xs text-white/75 mt-1">
                    IVA 1st-Time Pass
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-2xl font-bold">48 Hours</div>
                  <div className="text-xs text-white/75 mt-1">
                    Port Clearance
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-sm font-semibold text-amber-400">
                    ★★★★★
                  </div>
                  <div className="text-xs sm:text-sm text-white/75 mt-1">
                    4.9/5 Rating (140+ Reviews)
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 text-xs sm:text-sm font-medium bg-zinc-950/75 border border-white/20 rounded-full">
                  ✓ HMRC CDS Connected
                </span>
                <span className="px-4 py-2 text-xs sm:text-sm font-medium bg-zinc-950/75 border border-white/20 rounded-full">
                  ✓ DVSA Test Lane Presentation
                </span>
                <span className="px-4 py-2 text-xs sm:text-sm font-medium bg-zinc-950/75 border border-white/20 rounded-full">
                  ✓ Fast V5C Logbook Filing
                </span>
              </div>
            </div>

            {/* Right Side: Estimate Form Card */}
            <div className="lg:col-span-5 min-w-0">
              <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border-t-4 border-[#04A0FF]">
                <p className="text-xs font-bold tracking-wider uppercase text-[#04A0FF]">
                  Instant Quote &amp; Timeline Estimator
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">
                  Get Your Custom Clearance &amp; Duty Estimate
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Direct UK port rates • Response in 15 mins
                </p>

                <form
                  onSubmit={handleEstimateSubmit}
                  className="mt-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Enter your name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#04A0FF]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#04A0FF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Your WhatsApp or Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Phone Number"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-[#04A0FF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Service Needed *
                    </label>
                    <select
                      name="service_needed"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#04A0FF]"
                    >
                      <option value="All Services">All Services</option>
                      <option value="Customs Clearance Only">
                        Customs Clearance Only
                      </option>
                      <option value="IVA Testing & Modification">
                        IVA Testing &amp; Modification
                      </option>
                      <option value="DVLA Registration (V5C)">
                        DVLA Registration 
                      </option>

                      <option value="Mot Services(V5C)">
                        Mot Services 
                      </option>
                    </select>
                     

                  </div>
                  

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Vehicle Origin *
                      </label>
                      <select
                        name="vehicle_origin"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#04A0FF]"
                      >
                        <option value="Japan (JDM / Tokyo / Yokohama)">
                          Japan (JDM / Tokyo / Yokohama)
                        </option>
                        <option value="UAE / Dubai">UAE / Dubai</option>
                        <option value="USA / Canada">USA / Canada</option>
                        <option value="Europe">Europe</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Vehicle Age *
                      </label>
                      <select
                        name="vehicle_age"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#04A0FF]"
                      >
                        <option value="Under 10 Years (IVA Test)">
                          Under 10 Years (IVA Test)
                        </option>
                        <option value="10+ Years (Mutual Recognition)">
                          10+ Years (Mutual Recognition)
                        </option>
                        <option value="30+ Years (Classic)">
                          30+ Years (Classic)
                        </option>
                      </select>
                    </div>
                  </div>

                  {statusMessage && (
                    <p
                      className={`text-xs sm:text-sm font-medium rounded-lg px-3.5 py-2.5 ${
  statusMessage.type === "success"
    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
    : "bg-red-50 text-red-700 border border-red-200"
}`}
                    >
                      {statusMessage.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full mt-2 py-3 px-5 rounded-lg bg-[#04A0FF] hover:bg-sky-600 disabled:opacity-60 text-white text-sm font-semibold shadow-md transition cursor-pointer"
                  >
                    {submitting ? "Sending Estimate..." : "Get My Estimate"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Port Logistics & Customs Clearance Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-16 bg-white text-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2 min-w-0 bg-white p-2 sm:p-6 space-y-4">
            <p className="text-[#04A0FF] font-semibold">Port Logistics</p>
            <h2 className="text-black text-[20px] sm:text-[28px] font-[800] whitespace-nowrap">
              Customs Clearance Services
            </h2>

            <div className="space-y-4">
              <p className="text-[16px] text-black leading-[26px] font-[400]">
                Navigating the complex world of customs clearance can be
                daunting, especially with ever-changing UK regulations. At
                Mikaliza Autos, we provide expert freight forwarding and customs
                clearance services, ensuring a seamless process for our UK
                clients.
              </p>

              <p className="text-[16px] text-black leading-[26px] font-[400]">
                Directly linked to the main UK ports. We handle all required
                documentation including customs clearance, bill of lading
                presentation, VAT &amp; Duty advice, and settlement of shipping
                charges.
              </p>

              <p className="text-[16px] text-black leading-[26px] font-[400]">
                We specialize in vehicle importation, container shipments, and
                groupage cargo. We also arrange shunting, unpacking, storage,
                and delivery anywhere in the UK at competitive prices.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2 min-w-0">
            <img
              src="https://mikalizaautos.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fservices_image_1.33ec8de2.webp&w=750&q=75"
              alt="Customs clearance services"
              className="w-full h-[300px] sm:h-[450px] rounded-[10px] object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}