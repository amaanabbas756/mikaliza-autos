const OPENING_HOURS = [
  { day: "Monday", time: "10:00 am – 6:00 pm" },
  { day: "Tuesday", time: "10:00 am – 6:00 pm" },
  { day: "Wednesday", time: "10:00 am – 6:00 pm" },
  { day: "Thursday", time: "10:00 am – 6:00 pm" },
  { day: "Friday", time: "10:00 am – 6:00 pm" },
  { day: "Saturday", time: "10:00 am – 6:00 pm" },
  { day: "Sunday", time: "10:00 am – 6:00 pm" },
];

export default function Footer({ onGoHome, onGoFinance, onOpenImportPage }) {
  const handleNav = (e, action) => {
    if (typeof action === "function") {
      e.preventDefault();
      action();
    }
  };

  return (
    <footer className="w-full max-w-full overflow-x-clip">
      <div className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4 space-y-6">
              <button
                type="button"
                onClick={(e) => handleNav(e, onGoHome)}
                className="text-left focus:outline-none group"
              >
                <svg
                  viewBox="0 0 280 72"
                  className="h-14 w-auto"
                  aria-label="Mikaliza Autos"
                >
                  <path
                    d="M16 32 C55 15, 118 11, 168 18 C196 22, 224 26, 256 29"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M118 15 L146 15 L160 24 L112 24 Z"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.6"
                  />
                  <text
                    x="14"
                    y="49"
                    fill="#ffffff"
                    fontSize="26"
                    fontWeight="600"
                    letterSpacing="2.5"
                  >
                    MIKALIZA AUT
                  </text>
                  <circle
                    cx="233"
                    cy="41"
                    r="8"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  <circle cx="233" cy="41" r="3" fill="#38bdf8" />
                  <text
                    x="245"
                    y="49"
                    fill="#ffffff"
                    fontSize="26"
                    fontWeight="600"
                  >
                    S
                  </text>
                  <line
                    x1="14"
                    y1="61"
                    x2="74"
                    y2="61"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                  />
                  <text
                    x="140"
                    y="64"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="8.5"
                    letterSpacing="0.8"
                  >
                    Britain&apos;s #1 Used Cars Specialists
                  </text>
                  <line
                    x1="206"
                    y1="61"
                    x2="266"
                    y2="61"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>

              <ul className="space-y-4 text-sm text-zinc-200">
                <li className="flex items-center gap-3.5">
                  <svg
                    className="h-4 w-4 shrink-0 text-sky-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" />
                  </svg>
                  <a href="tel:03263136943" className="hover:text-sky-400 transition">
                    03263136943
                  </a>
                </li>

                <li className="flex items-center gap-3.5">
                  <svg
                    className="h-4 w-4 shrink-0 text-sky-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4.24l-8 5-8-5V6l8 5 8-5v2.24z" />
                  </svg>
                  <a
                    href="mailto:buy@mikalizaautos.com"
                    className="break-all hover:text-sky-400 transition"
                  >
                    buy@mikalizaautos.com
                  </a>
                </li>

                <li className="flex items-start gap-3.5">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1114.5 9 2.5 2.5 0 0112 11.5z" />
                  </svg>
                  <span>Yard 1, The Fairway, Edgware, NW7 3HS</span>
                </li>

                <li className="flex items-start gap-3.5">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1114.5 9 2.5 2.5 0 0112 11.5z" />
                  </svg>
                  <span>17, Eden Close, Wembley, HA0 1DB</span>
                </li>
              </ul>

              <div className="flex items-center gap-4 pt-1 text-sm text-zinc-300">
                <span>Social Media</span>
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="font-bold text-sky-400 hover:text-sky-300 transition"
                >
                  f
                </a>
                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="font-bold text-sky-400 hover:text-sky-300 transition"
                >
                  in
                </a>
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="flex h-5 w-5 items-center justify-center rounded-[5px] border-[1.7px] border-sky-400 hover:border-sky-300 transition"
                >
                  <span className="h-2 w-2 rounded-full border-[1.5px] border-sky-400" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <h3 className="text-lg font-medium text-white mb-5">
                Opening Hours
              </h3>
              <dl className="space-y-2.5 text-sm text-zinc-200 max-w-md">
                {OPENING_HOURS.map(({ day, time }) => (
                  <div key={day} className="flex items-center justify-between gap-4">
                    <dt className="text-zinc-200">{day}</dt>
                    <dd className="text-zinc-200 tabular-nums">{time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm text-zinc-200">
                If You Would Like To Book A Viewing, Please{" "}
                <button
                  type="button"
                  onClick={(e) => handleNav(e, onGoHome)}
                  className="text-sky-400 underline-offset-2 hover:underline"
                >
                  Contact Us
                </button>
                .
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-lg font-medium text-white mb-5">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-200">
                <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoHome)}
                    className="hover:text-sky-400 transition"
                  >
                    <a href="http://localhost:5173/mikaliza-autos/">Home</a>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoHome)}
                    className="hover:text-sky-400 transition"
                  >
                   <a href="http://localhost:5173/mikaliza-autos/import-services">Import-Services</a>
                  </button>
                </li>

                  <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoHome)}
                    className="hover:text-sky-400 transition"
                  >
                   <a href="http://localhost:5173/mikaliza-autos/finance">Finance</a>
                  </button>
                </li>


                 <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoHome)}
                    className="hover:text-sky-400 transition"
                  >
                   <a href="http://localhost:5173/mikaliza-autos/finance">About Us</a>
                  </button>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onOpenImportPage)}
                    className="hover:text-sky-400 transition"
                  >
                    Stock
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoFinance)}
                    className="hover:text-sky-400 transition"
                  >
                    Sell Your Car
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoFinance)}
                    className="hover:text-sky-400 transition"
                  >
                    Warranty
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoHome)}
                    className="hover:text-sky-400 transition"
                  >
                    Contact us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => handleNav(e, onGoFinance)}
                    className="hover:text-sky-400 transition"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <a href="#terms" className="hover:text-sky-400 transition">
                    Terms and Conditions
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="hover:text-sky-400 transition">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#f2f2f2] text-zinc-800 border-t border-zinc-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 px-6 py-4 pr-20 text-center text-xs sm:text-sm">
          <svg
            className="h-4 w-4 shrink-0 text-zinc-800"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M17 9h-1V7a4 4 0 00-8 0v2H7a2 2 0 00-2 2v9a2 2 0 002 2h10a2 2 0 002-2v-9a2 2 0 00-2-2zm-6 0V7a2 2 0 014 0v2h-4z" />
          </svg>
          <span>
            SSL secure. Please read our{" "}
            <a href="#privacy" className="text-sky-500 hover:underline">
              privacy policy
            </a>{" "}
            | © Mikaliza Autos LTD. – ALL RIGHTS RESERVED. REGISTERED IN 17,
            Eden Close, Wembley, HA0 1DB, ENGLAND &amp; WALES:{" "}
            <strong className="font-semibold text-zinc-950">03263136943</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}