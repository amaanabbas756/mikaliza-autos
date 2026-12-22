import React from "react";
import homeVideo from "../home-video.mp4";
import heroFallback from "../assets/hero.png";

const BASE_PATH = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

export default function Hero({ onGoFinance, onOpenImportPage }) {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden bg-zinc-950 text-white">
      {/* Background Video */}
      <video
        src={homeVideo}
        poster={heroFallback}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay taake text aur buttons clearly dikhein */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        {/* Left Side: Heading + 3 Buttons */}
        <div className="w-full max-w-xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.12] tracking-tight text-white">
            Proud To Be A
            <br />
            Top Rated
            <br />
            Dealer
          </h1>

          {/* Mobile par Full Width (w-full), Desktop par Auto Width (sm:w-auto) */}
          <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 w-full">
            <a
              href={`${BASE_PATH}/finance`}
              onClick={(e) => {
                e.preventDefault();
                onGoFinance?.();
              }}
              className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-md text-sm font-medium bg-black/45 hover:bg-black/65 text-white border border-white/60 backdrop-blur-[2px] transition-all duration-200"
            >
              <span>Apply Finance</span>
            </a>

            <a
              href={`${BASE_PATH}/import-services`}
              onClick={(e) => {
                e.preventDefault();
                onOpenImportPage?.();
              }}
              className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-md text-sm font-medium bg-[#0ea5e9] hover:bg-[#0284c7] text-white border border-[#0ea5e9] transition-all duration-200"
            >
              <span>Explore Stock</span>
            </a>

            <a
              href={`${BASE_PATH}/import-services`}
              onClick={(e) => {
                e.preventDefault();
                onOpenImportPage?.();
              }}
              className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-md text-sm font-medium bg-black/45 hover:bg-black/65 text-white border border-white/60 backdrop-blur-[2px] transition-all duration-200"
            >
              <span>Sell Your Car</span>
            </a>
          </div>
        </div>

        {/* Right Side: AutoTrader Badge Card */}
        <img
          src="https://mikalizaautos.com/brands/autotrader.png"
          alt="AutoTrader"
          className="w-[350px] max-w-full h-auto object-contain"
        />
      </div>

      {/* Bottom White Rounded Strip */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-5 bg-white rounded-t-3xl" />
    </section>

    
  );
}
