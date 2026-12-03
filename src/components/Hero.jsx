export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[85vh] flex items-center overflow-hidden bg-zinc-950 text-white"
    >
      {/* Banner Video from public/home-video.mp4 */}
      <video
        src="/home-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/65 to-zinc-950/35" />

      {/* Hero Content: Left Text + Right Badge */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          {/* Left Column */}
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Proud To Be A Top Rated Dealer
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#finance"
                className="capitalize px-6 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 rounded-lg transition-all duration-200"
              >
                apply finance
              </a>

              <a
                href="#inventory"
                className="capitalize px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#04A0FF] hover:bg-[#038ce0] rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                explore stock
              </a>

              <a
                href="#cars"
                className="capitalize px-6 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white hover:text-black backdrop-blur border border-white/30 rounded-lg transition-all duration-200"
              >
                see all cars
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="right-section flex justify-start lg:justify-end shrink-0">
            <img
              src="https://mikalizaautos.com/brands/autotrader.png"
              alt="AutoTrader Highly Rated Dealer"
              className="w-44 sm:w-52 lg:w-100 h-auto rounded-2xl shadow-2xl object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}