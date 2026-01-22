"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, Globe, Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="absolute top-0 left-0 z-50 w-full h-36 "
    >
      <div className="w-full h-11 bg-[#132E53] flex items-center justify-center">
        <p className="text-sm">
          The Allsopp & Allsopp Dubai Property 2025 Yearly Market Snapshot is now available . <span>Read the Report</span>
        </p>
      </div>
      <div className="px-36 flex items-center gap-10 justify-between h-24">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          
          <span
            className="text-[#002E53] font-bold text-xl"
          >
            ALLSOPP <span className="font-light">&</span> ALLSOPP
          </span>
        </Link>

       <div className="flex items-center gap-4">
         {/* Desktop Nav */}
        <nav
          className={`hidden lg:flex items-center gap-3 text-[15px] text-[#002E53]`}
        >
          <Link
            href="/buy"
            // className={`${scrolled ? "text-[#002E53]" : "text-white"} hover:text-[#B8CFD6] transition-colors uppercase`}
          >
            BUY
          </Link>
          <Link
            href="/rent"
            // className={`${scrolled ? "text-[#002E53]" : "text-white"} hover:text-[#B8CFD6] transition-colors uppercase`}
          >
            RENT
          </Link>
          <Link
            href="/private-office"
            // className={`${scrolled ? "text-[#002E53]" : "text-white"} hover:text-[#B8CFD6] transition-colors uppercase`}
          >
            PRIVATE OFFICE
          </Link>
          <Link
            href="/mortgages"
            // className={`${scrolled ? "text-[#002E53]" : "text-white"} hover:text-[#B8CFD6] transition-colors uppercase`}
          >
            MORTGAGES
          </Link>
          <Link
            href="/careers"
            // className={`${scrolled ? "text-[#002E53]" : "text-white"} hover:text-[#B8CFD6] transition-colors uppercase`}
          >
            CAREERS
          </Link>
          <Link
            href="/insights"
            // className={`${scrolled ? "text-[#002E53]" : "text-white"} hover:text-[#B8CFD6] transition-colors uppercase`}
          >
            INSIGHTS
          </Link>
        </nav>
      <h1>|</h1>
        {/* Desktop Utilities */}
        <div className="hidden lg:flex items-center gap-6">
           <Link
            href="/sell"
            className="text-[#002E53] text-[13px] font-bold whitespace-nowrap cursor-pointer"
          >
            LIST YOUR PROPERTY
          </Link>
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="text-[#002E53] flex items-center gap-1 text-xs font-bold"
            >
              <Globe size={18} />
              <span>{language}</span>
              <ChevronDown
                size={14}
                className={`transition-transform ${isLangOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isLangOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white shadow-xl rounded-md py-2 w-32 animate-in fade-in zoom-in duration-200">
                <button
                  onClick={() => {
                    setLanguage("EN");
                    setIsLangOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-gray-50 text-[#002E53]"
                >
                  ENGLISH
                </button>
                <button
                  onClick={() => {
                    setLanguage("AR");
                    setIsLangOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-gray-50 text-[#002E53]"
                >
                  العربية
                </button>
                <button
                  onClick={() => {
                    setLanguage("RU");
                    setIsLangOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-xs font-bold hover:bg-gray-50 text-[#002E53]"
                >
                  РУССКИЙ
                </button>
              </div>
            )}
          </div>

          {/* Search Icon */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="text-[#002E53]"
          >
            <Search size={24} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 lg:hidden">
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={scrolled ? "text-[#002E53]" : "text-white"}
          >
            <Search size={20} />
          </button>
          <button
            className={scrolled ? "text-[#002E53]" : "text-white"}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
       </div>
      </div>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl p-6 animate-in slide-in-from-top duration-300">
          <div className="container mx-auto max-w-4xl relative">
            <input
              type="text"
              placeholder="Search by community, project, or property type..."
              className="w-full border-2 border-gray-200 rounded-full py-4 px-12 focus:border-[#002E53] outline-none text-[#002E53] font-medium transition-all"
              autoFocus
            />
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#002E53]"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-2xl animate-in slide-in-from-top duration-300 h-screen">
          <div className="flex flex-col gap-6 p-8 font-bold text-xs tracking-[0.2em] text-[#002E53]">
            <Link
              href="/buy"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-50 pb-4"
            >
              BUY
            </Link>
            <Link
              href="/rent"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-50 pb-4"
            >
              RENT
            </Link>
            <Link
              href="/private-office"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-50 pb-4"
            >
              PRIVATE OFFICE
            </Link>
            <Link
              href="/mortgages"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-50 pb-4"
            >
              MORTGAGES
            </Link>
            <Link
              href="/careers"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-50 pb-4"
            >
              CAREERS
            </Link>
            <Link
              href="/insights"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-50 pb-4"
            >
              INSIGHTS
            </Link>
            <Link
              href="/sell"
              className="bg-[#002E53] text-white text-center py-4 rounded-sm"
              onClick={() => setIsOpen(false)}
            >
              LIST YOUR PROPERTY
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
