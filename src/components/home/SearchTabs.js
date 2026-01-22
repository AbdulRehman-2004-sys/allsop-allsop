"use client";

import { useState } from "react";

const SearchTabs = () => {
  const [activeTab, setActiveTab] = useState("BUY");
  const tabs = ["BUY", "RENT", "COMMERCIAL", "OFF-PLAN"];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex bg-white/10 backdrop-blur-md rounded-t-lg overflow-hidden w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-xs font-bold tracking-widest transition-all ${
              activeTab === tab
                ? "bg-white text-[#001e3c]"
                : "text-white hover:bg-white/20"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white p-6 rounded-b-lg rounded-tr-lg shadow-2xl flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 space-y-2 w-full">
          <label className="text-[10px] font-bold text-gray-400 tracking-wider">
            ENTER LOCATION
          </label>
          <input
            type="text"
            placeholder="Search by community or project..."
            className="w-full border-b-2 border-gray-100 py-2 focus:border-[#001e3c] outline-none text-[#001e3c] font-medium"
          />
        </div>

        <div className="w-full md:w-48 space-y-2">
          <label className="text-[10px] font-bold text-gray-400 tracking-wider">
            PROPERTY TYPE
          </label>
          <select className="w-full border-b-2 border-gray-100 py-2 focus:border-[#001e3c] outline-none text-[#001e3c] bg-transparent">
            <option>All Types</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Townhouse</option>
          </select>
        </div>

        <div className="w-full md:w-32 space-y-2">
          <label className="text-[10px] font-bold text-gray-400 tracking-wider">
            BEDROOMS
          </label>
          <select className="w-full border-b-2 border-gray-100 py-2 focus:border-[#001e3c] outline-none text-[#001e3c] bg-transparent">
            <option>Any</option>
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4+</option>
          </select>
        </div>

        <button className="btn-primary w-full md:w-auto h-[52px] px-10 flex items-center justify-center gap-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          SEARCH
        </button>
      </div>
    </div>
  );
};

export default SearchTabs;
