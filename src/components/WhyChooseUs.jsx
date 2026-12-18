import React from "react";

const features = [
  {
    title: "Customer-Centric Approach",
    description:
      "At Mikaliza Autos, you're not just another customer – you're part of our family. We go above and beyond to ensure your car-buying experience is smooth, enjoyable, and stress-free.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      </svg>
    ),
  },
  {
    title: "Convenient Payment Methods",
    description:
      "We accept all major credit and debit cards, providing you with a seamless and secure payment process. Your convenience is our priority.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <rect x="2.5" y="6" width="19" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path strokeLinecap="round" d="M6 10v4M18 10v4" />
      </svg>
    ),
  },
  {
    title: "Nationwide Delivery",
    description:
      "No matter where you are in the UK, we've got you covered. Our nationwide delivery service ensures your new car arrives at your doorstep, hassle-free and ready to hit the road.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"
        />
      </svg>
    ),
  },
  {
    title: "Extensive Selection of Vehicles",
    description:
      "We offer a wide range of both Japanese imports and UK cars, ensuring you'll find the ideal vehicle to suit your preferences and budget. Our inventory is carefully curated to include only the best-quality.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13M4 13h16v4a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1H7v1a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z"
        />
        <circle cx="7.5" cy="14.5" r="1" fill="currentColor" />
        <circle cx="16.5" cy="14.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">
          Why Choose Us ?
        </h2>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_35px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Light Blue Icon Box */}
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center mb-8">
                {item.icon}
              </div>

              {/* Card Title */}
              <h3 className="text-lg font-bold text-gray-900 leading-snug mb-3">
                {item.title}
              </h3>

              {/* Card Description */}
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}