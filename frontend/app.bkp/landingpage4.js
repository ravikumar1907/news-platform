'use client'

import React, { useState } from "react";

export default function VaarthaluPage() {
  const [language, setLanguage] = useState("telugu");

  const labels = {
    telugu: {
      home: "హోమ్",
      politics: "పాలిటిక్స్",
      business: "బిజినెస్",
      tech: "టెక్",
      sports: "స్పోర్ట్స్",
      entertainment: "ఎంటర్‌టైన్‌మెంట్"
    },
    english: {
      home: "Home",
      politics: "Politics",
      business: "Business",
      tech: "Tech",
      sports: "Sports",
      entertainment: "Entertainment"
    }
  };

  return (
    <div className="font-[Inter] text-gray-800 min-h-screen bg-white">
      {/* LEFT AD BAR (full height) - visible on large screens */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-52 bg-white border-r border-gray-100 p-4 gap-4 overflow-auto">
        <div className="mt-6 text-xs text-gray-500">Ad Inventory</div>

        <div className="flex-1 flex flex-col items-center justify-start gap-4">
          <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">Skyscraper 160×600</div>
          <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">MPU 300×250</div>
          <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">Native Tile</div>
        </div>

        <div className="text-xs text-gray-500">Contact sales for direct buys</div>
      </aside>

      {/* RIGHT AD BAR (full height) - visible on large screens */}
      <aside className="hidden lg:flex flex-col fixed right-0 top-0 bottom-0 w-52 bg-white border-l border-gray-100 p-4 gap-4 overflow-auto">
        <div className="mt-6 text-xs text-gray-500">Sponsored</div>

        <div className="flex-1 flex flex-col items-center justify-start gap-4">
          <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">Skyscraper 160×600</div>
          <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">Promoted Card</div>
          <div className="w-full bg-gray-50 border rounded p-3 text-center text-gray-400">Newsletter Ad</div>
        </div>

        <div className="text-xs text-gray-500">Advertise with us</div>
      </aside>

      {/* CENTER content: add left/right padding on large screens so content sits between bars */}
      <div className="relative lg:pl-[13rem] lg:pr-[13rem]">
        {/* Top Header */}
        <header className="bg-white shadow-md px-6 pt-6 pb-4 border-b border-gray-200 sticky top-0 z-50">
          <div className="flex flex-col items-center mb-2">
            <div className="text-sm text-blue-900 font-semibold mb-1 self-start ml-2 md:self-center md:ml-0">
              తెలుగు వార్తల కేంద్రం
            </div>
            <div className="flex items-end justify-center">
              <span className="text-6xl font-extrabold text-blue-900 tracking-tight">
                వార్తలు
              </span>
              <span className="text-lg font-extrabold text-blue-900 ml-1 mb-1">
                .నెట్
              </span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4 flex flex-col md:flex-row items-center justify-between">
            <nav className="flex flex-wrap md:flex-nowrap gap-x-6 text-blue-900 font-medium text-sm md:text-base tracking-wide">
              <a href="#" className="hover:text-blue-700 transition-colors duration-150 border-b-2 border-transparent hover:border-blue-700 py-1">
                {labels[language].home}
              </a>
              <a href="#" className="hover:text-blue-700 transition-colors duration-150 border-b-2 border-transparent hover:border-blue-700 py-1">
                {labels[language].politics}
              </a>
              <a href="#" className="hover:text-blue-700 transition-colors duration-150 border-b-2 border-transparent hover:border-blue-700 py-1">
                {labels[language].business}
              </a>
              <a href="#" className="hover:text-blue-700 transition-colors duration-150 border-b-2 border-transparent hover:border-blue-700 py-1">
                {labels[language].tech}
              </a>
              <a href="#" className="hover:text-blue-700 transition-colors duration-150 border-b-2 border-transparent hover:border-blue-700 py-1">
                {labels[language].sports}
              </a>
              <a href="#" className="hover:text-blue-700 transition-colors duration-150 border-b-2 border-transparent hover:border-blue-700 py-1">
                {labels[language].entertainment}
              </a>
            </nav>
            <div className="mt-3 md:mt-0 flex items-center space-x-4">
              <select
                className="border border-gray-300 rounded px-2 py-1 text-sm"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="telugu">తెలుగు</option>
                <option value="english">English</option>
              </select>
              <span className="text-xl text-blue-900 cursor-pointer">🔍</span>
            </div>
          </div>
        </header>

        {/* Breaking News / Marquee */}
        <div className="bg-blue-900 text-white py-2 px-4 text-sm font-semibold flex items-center space-x-4 overflow-hidden">
          <span className="font-bold whitespace-nowrap">Breaking News:</span>
          <div className="flex space-x-12 animate-marquee">
            <span className="whitespace-nowrap">New Bill passed in Assembly</span>
            <span className="whitespace-nowrap">Tollywood grosses 100Cr</span>
            <span className="whitespace-nowrap">Tech update: AI in 2025</span>
          </div>
        </div>

        <style>
          {`
            @keyframes marquee {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
            .animate-marquee {
              display: inline-block;
              white-space: nowrap;
              animation: marquee 20s linear infinite;
            }
          `}
        </style>

        {/* Content Grid */}
        <main className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 py-12 bg-white">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bg-white border-b pb-6">
              <img
                src={`https://via.placeholder.com/400x220?text=News+${item}`}
                alt={`News ${item}`}
                className="w-full h-auto object-cover mb-3"
              />
              <h2 className="text-2xl font-bold text-gray-900 mb-2 leading-snug">
                Sample Headline {item}
              </h2>
              <p className="text-gray-700 text-base leading-relaxed">
                Short news snippet goes here. This is a placeholder similar to vaarthalu.net layout.
              </p>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
