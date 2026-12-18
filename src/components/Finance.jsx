import { useState } from "react";
import downloadIcon from "../assets/download.svg";
import autoTraderBadge from "../assets/top-rated-autotrader.png";
import starsreview from "../assets/stars-svgrepo-com.svg";
import carswebp from "../assets/cars.webp";
import car2webp from "../assets/car2.webp";
import car3webp from "../assets/car3.webp";

const marqueeItems = [
  {
    id: "delivery",
    title: "Get Delivered All Over UK",
    subtitle: "At your doorstep",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#04A0FF]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1v-9.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    id: "warranty",
    title: "3 Months Autoguard Warranty",
    subtitle: "On most of our cars",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#04A0FF]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3.2v5.8c0 4.6-3 8.5-7 9.8-4-1.3-7-5.2-7-9.8V6.2L12 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12.2l1.7 1.7 3.5-3.6" />
      </svg>
    ),
  },
  {
    id: "cover",
    title: "12 Months Cover",
    subtitle: "Free AA Breakdown Cover",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#04A0FF]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l1.5-4.5A2 2 0 018.4 6h7.2a2 2 0 011.9 1.5L19 12" />
        <rect x="4" y="12" width="16" height="5.5" rx="1.5" />
        <circle cx="7.5" cy="17.5" r="1.5" fill="currentColor" />
        <circle cx="16.5" cy="17.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "autotrader",
    title: "Top Rated on Autotrader",
    subtitle: "For our customer service",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7 text-[#04A0FF]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.8l2.55 5.17 5.7.83-4.12 4.02.97 5.68L12 16.82l-5.1 2.68.97-5.68-4.12-4.02 5.7-.83L12 3.8z" />
      </svg>
    ),
  },
];

const carsList = [
  { image: carswebp, badge: "Save £550", title: "2017 BMW 2 Series", specs: "28,480 miles · Petrol · Automatic", price: "£9,950", oldPrice: "£10,500", monthly: "£246/month" },
  { image: car2webp, badge: "Save £400", title: "2019 Audi A3 Sportback", specs: "34,120 miles · Petrol · Manual", price: "£12,450", oldPrice: "£12,850", monthly: "£308/month" },
  { image: car3webp, badge: "Save £600", title: "2020 Toyota Yaris Hybrid", specs: "19,850 miles · Hybrid · Automatic", price: "£13,900", oldPrice: "£14,500", monthly: "£344/month" },
];

const stepsList = [
  { num: "1", title: "Check your eligibility", desc: "Answer a few questions online. It's a soft search, so lenders can't see it and your score isn't affected." },
  { num: "2", title: "Get your decision", desc: "We call or WhatsApp with what you can borrow and the monthly payment, usually the same hour." },
  { num: "3", title: "Choose and drive away", desc: "Pick any car within your budget, sign online or at the yard, and take the keys." },
];

const reviewsList = [
  { quote: "Applied online and got approved within hours. The team made the whole finance process crystal clear with no pressure. Collected my Honda Jazz the next day!", author: "David M.,", car: "Honda Jazz Hybrid" },
  { quote: "Being self-employed, I was worried about getting car finance. Mikaliza Autos guided me through the bank statement checks and sorted an affordable monthly rate.", author: "Tariq K.,", car: "VW Polo" },
  { quote: "Super fast service! The soft search gave me complete peace of mind, and the rate matched exactly what was calculated online. Fantastic dealership.", author: "Sarah L.,", car: "Toyota iQ" },
];

const creditCards = [
  { title: "Self-employed", desc: "Use tax returns or recent bank statements instead of standard payslips." },
  { title: "First-time buyers", desc: "No prior car finance history needed. Provisional licences accepted by select panel lenders." },
  { title: "Imperfect credit", desc: "Past missed payments don't always mean no. We work with specialist subprime partners." },
  { title: "Japanese imports", desc: "Full finance available on our freshly imported Japanese cars, which many high street lenders reject." },
];

const hpVsPcpRows = [
  { feature: "Best for", hp: "Owning the car outright at the end of the term", pcp: "Lower monthly payments and changing cars every 2–4 years" },
  { feature: "Monthly payments", hp: "Higher, as you pay off the full value of the car", pcp: "Lower, as a balloon payment is deferred to the end" },
  { feature: "At the end", hp: "The car is 100% yours with no extra fees", pcp: "Pay the final balloon, hand it back, or part-exchange" },
  { feature: "Mileage limit", hp: "None — drive as much as you need", pcp: "Yes, with excess mileage charges if exceeded" },
];

const faqsList = [
  { q: "Will checking my eligibility affect my credit score?", a: "No. Checking your eligibility starts with a soft search on your credit file, which only you can see and has no impact on your credit score." },
  { q: "Do I need a deposit?", a: "Not always. Depending on the vehicle, your circumstances, and lender criteria, finance options may be available with or without a deposit, or you can use part-exchange." },
  { q: "Can I part-exchange my current car?", a: "Yes. We can value your current vehicle and use its part-exchange equity towards your deposit on your next car." },
  { q: "Can I get finance on an imported car?", a: "Yes. Finance is available on vehicles we sell, including selected Japanese imports, subject to lender eligibility and vehicle criteria." },
  { q: "I'm self-employed. Can I still apply?", a: "Yes. Self-employed applicants are welcome to apply—lenders may request recent bank statements, tax returns, or proof of income to confirm affordability." },
  { q: "How long does the finance process take?", a: "The online eligibility check takes around 60 seconds, and our team typically follows up by phone or WhatsApp within a few hours during business opening hours." },
  { q: "Are you a direct lender or broker?", a: "We work as a credit broker, not a lender, introducing you to a panel of trusted UK finance lenders to find suitable options for your budget." },
];

const Stars = () => (
  <div className="flex items-center gap-0.5 text-[#F59E0B] text-[15px] leading-none" aria-label="5 out of 5 stars">
    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
  </div>
);

function MarqueeTrack({ items, ariaHidden = false }) {
  return (
    <div aria-hidden={ariaHidden} className="flex shrink-0 items-center">
      {items.map((item) => (
        <div key={item.id} className="flex items-center shrink-0">
          <div className="flex items-center gap-3.5 px-8">
            <div className="shrink-0">{item.icon}</div>
            <div className="text-left leading-tight">
              <p className="text-white text-[14px] font-bold whitespace-nowrap">{item.title}</p>
              <p className="text-[#A1A1AA] text-[12px] font-normal mt-0.5 whitespace-nowrap">{item.subtitle}</p>
            </div>
          </div>
          <span aria-hidden="true" className="h-9 w-[1px] bg-white/15 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function CarListingCard({ image, badge, title, specs, price, oldPrice, monthly, onCheckFinance, onViewCar }) {
  return (
    <div className="bg-white rounded-[16px] border border-slate-100 shadow-[0_10px_28px_rgba(4,160,255,0.12)] overflow-hidden flex flex-col">
      <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-100">
        <img src={image} alt={title} className="w-full h-full object-cover rounded-tl-[16px]" />
        {badge && (
          <span className="absolute top-3.5 left-3.5 bg-[#080807] text-white text-[12px] font-bold px-3.5 py-1.5 rounded-full shadow-sm">
            {badge}
          </span>
        )}
      </div>
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between text-left">
        <div>
          <h3 className="text-[#080807] text-[20px] font-bold leading-snug">{title}</h3>
          <p className="text-slate-500 text-[13px] font-normal mt-1">{specs}</p>
          <hr className="my-4 border-slate-200" />
          <div className="flex items-baseline gap-2.5">
            <span className="text-[#080807] text-[26px] font-extrabold tracking-tight">{price}</span>
            {oldPrice && <span className="text-slate-400 text-[14px] line-through">{oldPrice}</span>}
          </div>
          <p className="text-[#04A0FF] text-[15px] font-bold mt-1">or {monthly}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-5">
          <button type="button" onClick={onCheckFinance} className="py-3 px-4 rounded-full bg-[#04A0FF] hover:bg-[#0288D1] text-white text-[14px] font-bold shadow-[0_6px_16px_rgba(4,160,255,0.28)] transition-colors cursor-pointer">
            Check finance
          </button>
          <button type="button" onClick={onViewCar} className="py-3 px-4 rounded-full bg-white hover:bg-slate-50 text-[#080807] border border-[#080807] text-[14px] font-bold transition-colors cursor-pointer">
            View car
          </button>
        </div>
      </div>
    </div>
  );
}

function QuestionsBeforeApply() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-left">
        <h2 className="text-[#080807] text-[30px] sm:text-[36px] leading-[42px] font-bold">Questions before you apply</h2>
        <div className="mt-8 border-t border-slate-200 divide-y divide-slate-200">
          {faqsList.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group"
                >
                  <span className="text-[#080807] group-hover:text-[#04A0FF] text-[15px] sm:text-[16px] font-bold leading-[24px] transition-colors">
                    {item.q}
                  </span>
                  <span aria-hidden="true" className={`text-[#080807] group-hover:text-[#04A0FF] text-[20px] font-medium leading-none shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45 text-[#04A0FF]" : ""}`}>
                    +
                  </span>
                </button>
                {isOpen && <p className="text-slate-600 text-[14px] leading-[22px] pt-3 pr-8">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Finance() {
  const [monthlyBudget, setMonthlyBudget] = useState(150);
  const [deposit, setDeposit] = useState(500);
  const [years, setYears] = useState(5);

  const monthlyRate = 0.089 / 12;
  const months = years * 12;
  const rawBorrowing = monthlyBudget * ((1 - Math.pow(1 + monthlyRate, -months)) / monthlyRate);
  const maxCarPrice = Math.round((rawBorrowing + deposit) / 50) * 50;
  const formatGBP = (num) => `£${Math.round(num).toLocaleString("en-GB")}`;

  const heroChecks = [
    "Soft search first. Only you can see it on your credit file",
    "Hire Purchase and PCP from a panel of trusted UK lenders",
    "Use your part-exchange as the deposit",
  ];

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="max-w-xl space-y-4">
            <h2 className="text-black text-[36px] sm:text-[46px] leading-[44px] sm:leading-[56px] font-bold">
              Know what you can borrow before you come to the yard
            </h2>
            <p className="text-[#000000] text-[18px] leading-[28px] font-light">
              Finance on any car we sell, including Japanese imports. Check in about 60 seconds, with no effect on your credit score.
            </p>
            {heroChecks.map((text) => (
              <div key={text} className="flex items-center gap-3 mt-[2px]">
                <img src={downloadIcon} alt="Soft search check" className="w-5 h-5 shrink-0 object-contain" />
                <p className="text-[#000000] text-[16px] leading-[24px] font-normal">{text}</p>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-5 mt-[40px]">
              <img src={autoTraderBadge} alt="Top Rated AutoTrader" className="w-auto h-[40px] shrink-0 object-contain" />
              <div className="flex items-center gap-2">
                <img src={starsreview} alt="Customer review stars" className="w-auto h-[54px] shrink-0 object-contain" />
                <p className="text-[#000000] hover:text-[#04A0FF] font-bold transition-colors cursor-pointer">4.8 on Google (50+)</p>
              </div>
            </div>
            <p className="text-[#000000] font-normal">
              Prefer to talk first?{" "}
              <a href="https://wa.me/923263136943" target="_blank" rel="noopener noreferrer" className="font-bold text-black hover:underline">WhatsApp us</a>{" "}
              or call{" "}
              <a href="https://wa.me/923263136943" target="_blank" rel="noopener noreferrer" className="font-bold text-black hover:underline hover:text-[#04A0FF]">03263136943</a>
            </p>
          </div>

          <div className="bg-white rounded-[12px] border border-[#04A0FF]/50 shadow-[0_8px_24px_rgba(4,160,255,0.14)] px-6 sm:px-8 py-7 text-left">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[#080807] font-bold text-[22px] sm:text-[26px] leading-[30px]">What could I afford?</h2>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[#2f3030] text-[12px] font-medium">Step 1 of 3</span>
                <div className="flex items-center gap-1">
                  <span className="w-4 h-1.5 rounded-full bg-[#04A0FF]" />
                  <span className="w-4 h-1.5 rounded-full bg-slate-200" />
                  <span className="w-4 h-1.5 rounded-full bg-slate-200" />
                </div>
              </div>
            </div>
            <p className="text-slate-600 text-[14px] leading-[20px] mt-1.5">Set your budget to see the price of car it could cover.</p>

            <div className="mt-6">
              <div className="flex items-center justify-between text-[15px] font-bold text-[#080807]">
                <label htmlFor="monthly-budget">Monthly budget</label>
                <span className="text-[#04A0FF] text-[17px]">{formatGBP(monthlyBudget)}</span>
              </div>
              <input id="monthly-budget" type="range" min={50} max={1000} step={10} value={monthlyBudget} onChange={(e) => setMonthlyBudget(Number(e.target.value))} className="w-full h-2 mt-3 rounded-lg bg-slate-200 accent-[#04A0FF] cursor-pointer" />
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between text-[15px] font-bold text-[#080807]">
                <label htmlFor="deposit-amount">Deposit or part-exchange</label>
                <span className="text-[#04A0FF] text-[17px]">{formatGBP(deposit)}</span>
              </div>
              <input id="deposit-amount" type="range" min={0} max={15000} step={100} value={deposit} onChange={(e) => setDeposit(Number(e.target.value))} className="w-full h-2 mt-3 rounded-lg bg-slate-200 accent-[#04A0FF] cursor-pointer" />
            </div>

            <div className="mt-6">
              <p className="text-[15px] font-bold text-[#080807]">Pay over</p>
              <div className="grid grid-cols-5 gap-2 mt-3">
                {[1, 2, 3, 4, 5].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setYears(yr)}
                    className={`py-2.5 px-2 rounded-[8px] text-[14px] font-bold border transition-all cursor-pointer ${
                      years === yr ? "bg-[#EAF6FF] border-[#04A0FF] text-[#080807]" : "bg-white border-slate-200 text-[#080807] hover:border-slate-300"
                    }`}
                  >
                    {yr} {yr === 1 ? "yr" : "yrs"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex rounded-[10px] overflow-hidden border-[2.5px] border-[#080807] bg-[#FACC15]">
              <div className="w-11 bg-[#1D4ED8] text-white flex flex-col items-center justify-center text-[11px] font-bold leading-tight shrink-0">
                <span>GB</span><span className="text-[9px] font-semibold mt-0.5">UK</span>
              </div>
              <div className="flex-1 py-3 px-4 text-center text-[#080807]">
                <p className="text-[12px] font-medium">You could look at cars up to</p>
                <p className="text-[32px] sm:text-[36px] font-extrabold leading-tight tracking-tight mt-0.5">{formatGBP(maxCarPrice)}</p>
              </div>
            </div>

            <p className="text-[12px] leading-[17px] text-slate-600 mt-3.5">
              Guide only, at our <strong className="text-slate-800">8.9%</strong> representative APR. Your rate depends on your circumstances.
            </p>

            <button type="button" className="w-full mt-5 py-3.5 px-5 rounded-full bg-[#04A0FF] hover:bg-[#0288D1] text-white text-[16px] font-bold shadow-[0_6px_18px_rgba(4,160,255,0.3)] transition-colors cursor-pointer">
              Check if I&apos;m eligible
            </button>

            <div className="flex items-center justify-between gap-2 mt-3 text-[12px]">
              <button type="button" className="font-bold text-[#080807] hover:underline cursor-pointer">See cars up to {formatGBP(maxCarPrice)}</button>
              <span className="text-slate-500">No effect on credit score</span>
            </div>

            <p className="text-[11px] leading-[16px] text-slate-500 mt-4 pt-3 border-t border-slate-100">
              <strong className="text-slate-700 font-semibold">Representative example:</strong> Cash price £5,500, deposit £500, borrowing £5,000 over 48 months at <strong className="text-slate-700 font-semibold">8.9% APR representative (fixed)</strong>. 48 monthly payments of £123.37. Total cost of credit £921.98. Total amount payable £6,421.98.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Key dealership benefits" className="group w-full bg-[#070707] py-4 overflow-hidden select-none">
        <style>{`
          @keyframes mikalizaMarquee { 0% { transform: translate3d(0, 0, 0); } 100% { transform: translate3d(-50%, 0, 0); } }
          .mikaliza-marquee-track { display: flex; width: max-content; animation: mikalizaMarquee 26s linear infinite; will-change: transform; }
          .group:hover .mikaliza-marquee-track { animation-play-state: paused; }
        `}</style>
        <div className="mikaliza-marquee-track">
          <MarqueeTrack items={marqueeItems} />
          <MarqueeTrack items={marqueeItems} ariaHidden />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-black max-w-2xl">
          <h2 className="text-[32px] sm:text-[36px] leading-[42px] font-bold">Cars you could drive away in</h2>
          <p className="text-[#424241] text-[15px] leading-[22px] mt-1.5">
            Monthly prices: £0 deposit over 48 months at 8.9% APR representative (T&amp;C Apply). See representative example below.
          </p>
        </div>
        <button type="button" className="bg-white border border-black text-black font-medium px-6 py-3 rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer shrink-0">
          See all used cars
        </button>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {carsList.map((car) => <CarListingCard key={car.title} {...car} />)}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 text-[#292929] text-[14px] flex justify-center pt-2 pb-10">
        <button type="button" className="capitalize font-semibold cursor-pointer hover:text-[#04A0FF] transition-colors">
          See all used cars
        </button>
      </section>

      <section className="bg-[#EEF4F8] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-left max-w-2xl">
            <h2 className="text-[#080807] text-[30px] sm:text-[36px] leading-[42px] font-bold">How finance works with us?</h2>
            <p className="text-slate-600 text-[16px] leading-[26px] font-normal mt-2">
              Most customers are approved before they visit, so your trip to the yard is about choosing the car rather than paperwork.
            </p>
          </div>
          <div className="mt-8 bg-white rounded-[16px] border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 overflow-hidden">
            {stepsList.map((step) => (
              <div key={step.num} className="p-8 sm:p-10 text-left">
                <div className="w-10 h-10 rounded-full bg-[#04A0FF] text-white font-bold text-[16px] inline-flex items-center justify-center">{step.num}</div>
                <h3 className="text-[#080807] text-[19px] font-bold mt-5">{step.title}</h3>
                <p className="text-slate-600 text-[14px] leading-[22px] mt-2">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-[#080807] text-[30px] sm:text-[36px] leading-[42px] font-bold">What our customers say</h2>
          <div className="flex items-center gap-3">
            <span className="text-[#080807] text-[32px] sm:text-[36px] font-extrabold leading-none tracking-tight">4.8</span>
            <div className="text-left">
              <Stars />
              <p className="text-slate-600 text-[12px] font-medium mt-1">50+ Google reviews</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {reviewsList.map((rev) => (
            <div key={rev.author} className="bg-[#EEF4F8] rounded-[16px] border border-slate-200/70 p-7 flex flex-col justify-between text-left">
              <div>
                <Stars />
                <p className="text-[#1E293B] text-[14px] leading-[22px] mt-4">&ldquo;{rev.quote}&rdquo;</p>
              </div>
              <p className="text-[13px] mt-5">
                <strong className="text-[#080807] font-bold">{rev.author}</strong>{" "}
                <span className="text-slate-500">{rev.car}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#EEF4F8] py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-left max-w-2xl">
            <h2 className="text-[30px] sm:text-[36px] font-bold leading-[42px] text-black">Finance for more than just perfect credit</h2>
            <p className="text-[#454647] text-[16px] leading-[26px] font-normal mt-2">
              We work with multiple accredited lenders, so we look for the best package that fits your unique situation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {creditCards.map((c) => (
              <div key={c.title} className="bg-white rounded-[12px] border border-slate-200/70 px-6 py-8 space-y-3 text-left">
                <h4 className="text-[16px] text-black font-bold">{c.title}</h4>
                <p className="text-[14px] text-slate-600 leading-[24px]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="text-left max-w-2xl">
          <h2 className="text-[#080807] text-[30px] sm:text-[36px] leading-[42px] font-bold">Hire Purchase or PCP?</h2>
          <p className="text-slate-600 text-[15px] leading-[24px] mt-2">
            Most of our customers choose Hire Purchase because they want full ownership of the vehicle at the end. We&apos;ll advise which product best matches your vehicle and budget.
          </p>
        </div>
        <div className="mt-8 rounded-[16px] border border-slate-200 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-[#070707] text-white">
                <th className="py-4 px-6 text-[14px] font-bold w-[24%]">Feature</th>
                <th className="py-4 px-6 text-[14px] font-bold w-[38%]">Hire Purchase (HP)</th>
                <th className="py-4 px-6 text-[14px] font-bold w-[38%]">Personal Contract Purchase (PCP)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-[14px]">
              {hpVsPcpRows.map((row, idx) => (
                <tr key={row.feature} className={idx % 2 === 1 ? "bg-[#F8FAFC]/70" : "bg-white"}>
                  <td className="py-4.5 px-6 font-bold text-[#080807]">{row.feature}</td>
                  <td className="py-4.5 px-6 text-slate-600">{row.hp}</td>
                  <td className="py-4.5 px-6 text-slate-600">{row.pcp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#EEF4F8] py-14 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 text-left space-y-5">
            <h2 className="text-[#080807] text-[30px] sm:text-[36px] leading-[42px] font-bold">After you apply</h2>
            <div className="flex items-start gap-3.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-5 h-5 text-[#04A0FF] shrink-0 mt-0.5">
                <circle cx="12" cy="12" r="9" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
              </svg>
              <p className="text-slate-600 text-[14px] leading-[22px]"><strong className="text-[#080807] font-bold">We reply quickly.</strong> By phone or WhatsApp, usually within a few hours during business opening times.</p>
            </div>
            <div className="flex items-start gap-3.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-5 h-5 text-[#04A0FF] shrink-0 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3.2v5.8c0 4.6-3 8.5-7 9.8-4-1.3-7-5.2-7-9.8V6.2L12 3z" />
              </svg>
              <p className="text-slate-600 text-[14px] leading-[22px]"><strong className="text-[#080807] font-bold">Your details stay private.</strong> Shared only with trusted panel lenders strictly to produce your finance quote.</p>
            </div>
            <div className="flex items-start gap-3.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="w-5 h-5 text-[#04A0FF] shrink-0 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <p className="text-slate-600 text-[14px] leading-[22px]"><strong className="text-[#080807] font-bold">Zero commitment.</strong> Receiving a finance approval does not oblige you to purchase any vehicle.</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-[16px] border border-slate-200/80 shadow-[0_6px_24px_rgba(0,0,0,0.04)] p-7 sm:p-8 text-left">
              <h3 className="text-[#080807] text-[18px] font-bold leading-snug">Bring these when you collect:</h3>
              <ul className="mt-4 space-y-2.5 text-[14px] leading-[21px] text-slate-600 list-disc pl-5 marker:text-[#04A0FF]">
                <li>Valid photo driving licence (UK or EU)</li>
                <li>Proof of address dated within the last 3 months</li>
                <li>Recent payslips or bank statements (if requested by lender)</li>
              </ul>
              <button type="button" className="w-full mt-6 py-3.5 px-5 rounded-full bg-[#04A0FF] hover:bg-[#0288D1] text-white text-[14px] font-bold shadow-[0_6px_18px_rgba(4,160,255,0.28)] transition-colors cursor-pointer">
                Start my eligibility check
              </button>
            </div>
          </div>
        </div>
      </section>

      <QuestionsBeforeApply />

      {/* ===== FINAL CTA BANNER SECTION ===== */}
<section className="bg-[#04A0FF] py-14 px-4">
  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
    {/* Left Content & Buttons */}
    <div className="max-w-xl text-left">
      <h2 className="text-white text-[30px] sm:text-[36px] leading-[42px] font-bold">
        Find out what you can borrow today
      </h2>

      <p className="text-white/95 text-[14px] sm:text-[15px] leading-[22px] mt-2.5">
        Check online in about 60 seconds with no credit score penalty, or talk
        it through with our specialists. We&apos;re open 7 days a week.
      </p>

      <div className="flex flex-wrap items-center gap-3.5 mt-6">
        <button
          type="button"
          className="bg-white hover:bg-slate-100 text-[#080807] text-[14px] font-bold px-7 py-3.5 rounded-full shadow-sm transition-colors cursor-pointer"
        >
          Check my eligibility
        </button>

        <a
          href="https://wa.me/923263136943?text=Hi%20Mikaliza%20Autos%2C%20I%27d%20like%20to%20check%20car%20finance%20options."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#22A34A] hover:bg-[#1C8B3E] text-white text-[14px] font-bold px-8 py-3.5 rounded-full shadow-sm transition-colors inline-flex items-center justify-center"
        >
          WhatsApp us
        </a>
      </div>
    </div>

    {/* Right Dark Info Box */}
    <div className="w-full lg:w-auto lg:min-w-[440px] bg-[#141414] text-white rounded-[16px] px-6 sm:px-8 py-6 text-left shadow-[0_10px_28px_rgba(0,0,0,0.16)] space-y-2 text-[13px] leading-[20px]">
      <p>
        <strong className="font-bold text-white">Call:</strong> 03263136943
      </p>
      <p>
        <strong className="font-bold text-white">Showroom:</strong> Yard 1, The
        Fairway, Edgware, NW7 3HS
      </p>
      <p>
        <strong className="font-bold text-white">Office Registered:</strong> 17
        Eden Close, Wembley, HA0 1DB
      </p>
      <p>
        <strong className="font-bold text-white">Open:</strong> 10am–6pm, 7
        days a week
      </p>
    </div>
  </div>
</section>
    </>
  );
}