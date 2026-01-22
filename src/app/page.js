"use client";

import SearchTabs from "@/components/home/SearchTabs";
import PropertyCard from "@/components/ui/PropertyCard";
import PodcastSection from "@/components/home/PodcastSection";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, Play, FileText, Users, MessageCircle } from "lucide-react";

export default function Home() {
  const data = {
    properties: [
      {
        _id: "1",
        title: "Luxury Villa, Emirates Hills",
        location: "EMIRATES HILLS, DUBAI",
        beds: 6,
        baths: 8,
        area: "12,500",
        price: 45000000,
        type: "SALE",
        isPremium: true,
        image: "/luxury_villa_dubai.png",
      },
      {
        _id: "2",
        title: "Modern Penthouse, Palm Jumeirah",
        location: "PALM JUMEIRAH, DUBAI",
        beds: 4,
        baths: 5,
        area: "6,200",
        price: 18000000,
        type: "SALE",
        isPremium: false,
        image: "/luxury_villa_dubai.png",
      },
      {
        _id: "3",
        title: "Contemporary Villa, Dubai Hills",
        location: "DUBAI HILLS ESTATE, DUBAI",
        beds: 5,
        baths: 6,
        area: "8,500",
        price: 125000,
        type: "RENT",
        isPremium: true,
        image: "/luxury_villa_dubai.png",
      },
    ],
    podcasts: [
      {
        _id: "1",
        title: "Episode 1: Real Estate Trends in Dubai",
        thumbnail: "/luxury_villa_dubai.png",
        category: "PODCAST",
      },
      {
        _id: "2",
        title: "Episode 2: Investment Opportunities",
        thumbnail: "/luxury_villa_dubai.png",
        category: "PODCAST",
      },
      {
        _id: "3",
        title: "Episode 3: Luxury Living",
        thumbnail: "/luxury_villa_dubai.png",
        category: "PODCAST",
      },
    ],
    offPlanProjects: [
      {
        _id: "1",
        title: "Floarea Oasis",
        description: "A serene contemporary living destination in Dubailand's DLRC by Mashriq Elite Developments",
        location: "Dubai Land Residence Complex (DLRC)",
        image: "/luxury_villa_dubai.png",
      },
      {
        _id: "2",
        title: "Floarea Breeze",
        description: "Waterfront luxury and coastal elegance reimagined in Dubai Islands",
        location: "Dubai Islands",
        image: "/luxury_villa_dubai.png",
      },
    ],
  };
  const loading = false;
// #E7F4F6
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden bg-[#B8D9DE]">
        <div className=" pl-36 relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="animate-in fade-in slide-in-from-left duration-1000">
            <h1 className="text-6xl font-bold leading-[0.9] mb-8 tracking-tighter">
              Find your place.
            </h1>
            
            <SearchTabs />
          </div>
          <div className="hidden lg:block relative h-screen mt-72 w-full animate-in fade-in zoom-in duration-1000">
            <div className="absolute inset-0 rounded-tl-[100px] overflow-hidden shadow-2xl">
              <Image
                src="/luxury_villa_dubai.png"
                alt="Luxury Dubai Lifestyle"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              href="/valuation"
              className="group p-12 bg-[#F8FAFB] hover:bg-[#002E53] transition-all duration-500 rounded-sm"
            >
              <span className="text-[#B8CFD6] font-bold tracking-[0.2em] text-[10px] mb-4 block">
                SERVICE
              </span>
              <h3 className="text-3xl font-bold text-[#002E53] group-hover:text-white mb-6">
                Property <br /> Valuation
              </h3>
              <div className="flex items-center gap-2 text-[#002E53] group-hover:text-white font-bold text-xs tracking-widest">
                FIND OUT MORE <ArrowRight size={16} />
              </div>
            </Link>
            <Link
              href="/podcasts"
              className="group p-12 bg-[#F8FAFB] hover:bg-[#002E53] transition-all duration-500 rounded-sm"
            >
              <span className="text-[#B8CFD6] font-bold tracking-[0.2em] text-[10px] mb-4 block">
                MEDIA
              </span>
              <h3 className="text-3xl font-bold text-[#002E53] group-hover:text-white mb-6">
                Latest <br /> Podcasts
              </h3>
              <div className="flex items-center gap-2 text-[#002E53] group-hover:text-white font-bold text-xs tracking-widest">
                LISTEN NOW <ArrowRight size={16} />
              </div>
            </Link>
            <Link
              href="/insights"
              className="group p-12 bg-[#F8FAFB] hover:bg-[#002E53] transition-all duration-500 rounded-sm"
            >
              <span className="text-[#B8CFD6] font-bold tracking-[0.2em] text-[10px] mb-4 block">
                INSIGHTS
              </span>
              <h3 className="text-3xl font-bold text-[#002E53] group-hover:text-white mb-6">
                Market <br /> Snapshots
              </h3>
              <div className="flex items-center gap-2 text-[#002E53] group-hover:text-white font-bold text-xs tracking-widest">
                VIEW REPORTS <ArrowRight size={16} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-24 bg-[#F8FAFB]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                PREMIUM LISTINGS
              </span>
              <h2 className="text-4xl md:text-5xl text-[#002E53] font-bold leading-tight">
                Featured Properties
              </h2>
            </div>
            <Link
              href="/buy"
              className="mt-6 md:mt-0 text-[11px] font-bold tracking-widest text-[#002E53] border-b-2 border-[#B8CFD6] pb-1 hover:text-[#B8CFD6] transition-colors uppercase"
            >
              VIEW ALL LISTINGS
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {loading
              ? [1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-96 bg-gray-200 animate-pulse rounded-sm"
                  />
                ))
              : data.properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
          </div>
        </div>
      </section>

      {/* Podcast Section */}
      <PodcastSection podcasts={data.podcasts} />

      {/* Mortgage Section */}
      <section className="py-24 bg-[#002E53]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                FINANCIAL SERVICES
              </span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Find your perfect mortgage
              </h2>
              <p className="text-white/80 text-lg mb-8 font-light leading-relaxed max-w-xl">
                Your home-buying journey should be smooth and stress-free. Speak to our in-house mortgage team today and get access to the best rates in the UAE.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/mortgages"
                  className="bg-[#B8CFD6] text-[#002E53] px-8 py-3 font-bold tracking-widest text-xs uppercase hover:bg-white transition-colors"
                >
                  MORTGAGE CALCULATOR
                </Link>
                <Link
                  href="/contact"
                  className="border-2 border-[#B8CFD6] text-[#B8CFD6] px-8 py-3 font-bold tracking-widest text-xs uppercase hover:bg-[#B8CFD6] hover:text-[#002E53] transition-colors"
                >
                  SPEAK TO TEAM
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="/luxury_villa_dubai.png"
                alt="Mortgage Services"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Private Office Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-sm overflow-hidden shadow-2xl order-2 lg:order-1">
              <Image
                src="/luxury_villa_dubai.png"
                alt="Private Office"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                PREMIUM SERVICE
              </span>
              <h2 className="text-4xl md:text-5xl text-[#002E53] font-bold leading-tight mb-6">
                Ultra-luxury property advisory
              </h2>
              <p className="text-gray-600 text-lg mb-8 font-light leading-relaxed">
                Dubai's first-ever homegrown private office for ultra-luxury property advisory. Catering exclusively to high-net-worth individuals, ultra-high-net-worth individuals and family offices, offering exceptionally comprehensive advisory services with the utmost confidentiality and discretion.
              </p>
              <Link
                href="/private-office"
                className="inline-flex items-center gap-2 text-[#002E53] font-bold text-sm tracking-widest uppercase border-b-2 border-[#B8CFD6] pb-1 hover:text-[#B8CFD6] transition-colors"
              >
                DISCOVER MORE <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Off-Plan Section */}
      <section className="py-24 bg-[#F8FAFB]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                UPCOMING DEVELOPMENTS
              </span>
              <h2 className="text-4xl md:text-5xl text-[#002E53] font-bold leading-tight">
                Be the first to explore the latest off-plan launches
              </h2>
            </div>
            <Link
              href="/off-plan"
              className="mt-6 md:mt-0 text-[11px] font-bold tracking-widest text-[#002E53] border-b-2 border-[#B8CFD6] pb-1 hover:text-[#B8CFD6] transition-colors uppercase"
            >
              SEARCH PROJECTS
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {data.offPlanProjects.map((project) => (
              <div key={project._id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <p className="text-[#B8CFD6] text-[10px] font-bold mb-3 tracking-[0.2em] uppercase">
                    {project.location}
                  </p>
                  <h3 className="text-2xl font-bold text-[#002E53] group-hover:text-[#B8CFD6] transition-colors mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <Link
                    href={`/property/${project._id}`}
                    className="inline-flex items-center gap-2 text-[#002E53] font-bold text-xs tracking-widest uppercase border-b-2 border-[#B8CFD6] pb-1 hover:text-[#B8CFD6] transition-colors"
                  >
                    VIEW PROJECT <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valuation Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                SELLER SERVICES
              </span>
              <h2 className="text-4xl md:text-5xl text-[#002E53] font-bold leading-tight mb-6">
                Discover your home's true value
              </h2>
              <p className="text-gray-600 text-lg mb-8 font-light leading-relaxed">
                Our teams have hundreds of active buyers and tenants eager to find properties in Dubai for purchase and rent. Get a free valuation from our expert agents.
              </p>
              <Link
                href="/sell"
                className="bg-[#002E53] text-white px-8 py-3 font-bold tracking-widest text-xs uppercase hover:bg-[#B8CFD6] hover:text-[#002E53] transition-colors inline-block"
              >
                LIST YOUR PROPERTY
              </Link>
            </div>
            <div className="relative h-96 rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="/luxury_villa_dubai.png"
                alt="Property Valuation"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="py-24 bg-[#F8FAFB]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-sm overflow-hidden shadow-2xl order-2 lg:order-1">
              <Image
                src="/luxury_villa_dubai.png"
                alt="Careers"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                JOIN US
              </span>
              <h2 className="text-4xl md:text-5xl text-[#002E53] font-bold leading-tight mb-6">
                Exceptional service is our thing
              </h2>
              <p className="text-gray-600 text-lg mb-8 font-light leading-relaxed">
                We're looking for ambitious individuals that thrive in a high-pressure, incentive driven environment and we provide such candidates with the opportunity to earn almost limitless amounts of tax-free money.
              </p>
              <Link
                href="/careers"
                className="bg-[#002E53] text-white px-8 py-3 font-bold tracking-widest text-xs uppercase hover:bg-[#B8CFD6] hover:text-[#002E53] transition-colors inline-block"
              >
                ARE YOU READY?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Video Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              VIDEO CONTENT
            </span>
            <h2 className="text-4xl md:text-5xl text-[#002E53] font-bold leading-tight mb-12">
              Dubai Property Market Snapshot 2024
            </h2>

            <div className="relative aspect-video rounded-sm overflow-hidden shadow-2xl bg-black mb-8 group cursor-pointer">
              <Image
                src="/luxury_villa_dubai.png"
                alt="Market Snapshot Video"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="text-white fill-current ml-1" size={40} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Link href="/careers" className="group p-8 bg-[#F8FAFB] hover:bg-[#002E53] transition-all rounded-sm">
                <div className="flex items-center justify-center w-12 h-12 bg-[#B8CFD6] rounded-full mb-4 group-hover:bg-white transition-colors">
                  <Users size={24} className="text-[#002E53]" />
                </div>
                <h3 className="text-xl font-bold text-[#002E53] group-hover:text-white mb-2 transition-colors">
                  Life at Allsopp & Allsopp
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors mb-4">
                  Discover a culture like no other and why we're more than just a workplace
                </p>
                <span className="text-[#B8CFD6] font-bold text-xs tracking-widest group-hover:text-white transition-colors">LEARN MORE →</span>
              </Link>

              <Link href="/insights" className="group p-8 bg-[#F8FAFB] hover:bg-[#002E53] transition-all rounded-sm">
                <div className="flex items-center justify-center w-12 h-12 bg-[#B8CFD6] rounded-full mb-4 group-hover:bg-white transition-colors">
                  <MessageCircle size={24} className="text-[#002E53]" />
                </div>
                <h3 className="text-xl font-bold text-[#002E53] group-hover:text-white mb-2 transition-colors">
                  On The Move
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors mb-4">
                  From Dubai real estate to lifestyle trends and the latest headlines
                </p>
                <span className="text-[#B8CFD6] font-bold text-xs tracking-widest group-hover:text-white transition-colors">READ NOW →</span>
              </Link>

              <Link href="/insights" className="group p-8 bg-[#F8FAFB] hover:bg-[#002E53] transition-all rounded-sm">
                <div className="flex items-center justify-center w-12 h-12 bg-[#B8CFD6] rounded-full mb-4 group-hover:bg-white transition-colors">
                  <FileText size={24} className="text-[#002E53]" />
                </div>
                <h3 className="text-xl font-bold text-[#002E53] group-hover:text-white mb-2 transition-colors">
                  Dubai Community Guides
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors mb-4">
                  Discover the heart and soul of Dubai's communities
                </p>
                <span className="text-[#B8CFD6] font-bold text-xs tracking-widest group-hover:text-white transition-colors">EXPLORE →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Channel Section */}
      <section className="py-24 bg-[#002E53]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="text-[#B8CFD6] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                STAY UPDATED
              </span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Bringing you market insights as they happen
              </h2>
              <p className="text-white/80 text-lg mb-8 font-light leading-relaxed">
                From first access to off-plan developments, expert advice, and market insights in real time - all delivered straight to your phone. Join First Access and stay ahead of the market.
              </p>
              <Link
                href="https://whatsapp.com/channel/0029VbBdhckCXC3Ie0coMk2k"
                target="_blank"
                className="bg-[#B8CFD6] text-[#002E53] px-8 py-3 font-bold tracking-widest text-xs uppercase hover:bg-white transition-colors inline-block"
              >
                FOLLOW ON WHATSAPP
              </Link>
            </div>
            <div className="relative h-96 rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="/luxury_villa_dubai.png"
                alt="WhatsApp Channel"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white border-t border-gray-200">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl text-[#002E53] font-bold leading-tight mb-6">
              Stay in the loop
            </h2>
            <p className="text-gray-600 text-lg mb-8 font-light">
              Sign up to our weekly newsletter for market updates and exclusive insights
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 border border-gray-300 rounded-sm focus:outline-none focus:border-[#B8CFD6]"
                required
              />
              <button
                type="submit"
                className="bg-[#002E53] text-white px-8 py-3 font-bold tracking-widest text-xs uppercase hover:bg-[#B8CFD6] hover:text-[#002E53] transition-colors whitespace-nowrap"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="relative h-[60vh] w-full flex items-center bg-[#002E53] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/luxury_villa_dubai.png"
            alt="Dubai Skyline"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-white text-5xl md:text-7xl font-bold mb-8 italic">
            Dubai awaits.
          </h2>
          <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light">
            Whether you're looking for a new career or a new home, the journey
            starts here.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/careers"
              className="bg-white text-[#002E53] px-10 py-4 font-bold tracking-widest text-xs uppercase hover:bg-[#B8CFD6] transition-colors"
            >
              JOIN OUR TEAM
            </Link>
            <Link
              href="/sell"
              className="border-2 border-white text-white px-10 py-4 font-bold tracking-widest text-xs uppercase hover:bg-white hover:text-[#002E53] transition-colors"
            >
              LIST WITH US
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-5xl font-bold text-[#002E53] mb-2 font-outfit">
                15+
              </p>
              <p className="text-[10px] font-bold text-[#B8CFD6] tracking-[0.2em] uppercase">
                Years of Experience
              </p>
            </div>
            <div>
              <p className="text-5xl font-bold text-[#002E53] mb-2 font-outfit">
                300+
              </p>
              <p className="text-[10px] font-bold text-[#B8CFD6] tracking-[0.2em] uppercase">
                Expert Brokers
              </p>
            </div>
            <div>
              <p className="text-5xl font-bold text-[#002E53] mb-2 font-outfit">
                25k+
              </p>
              <p className="text-[10px] font-bold text-[#B8CFD6] tracking-[0.2em] uppercase">
                Properties Sold
              </p>
            </div>
            <div>
              <p className="text-5xl font-bold text-[#002E53] mb-2 font-outfit">
                68
              </p>
              <p className="text-[10px] font-bold text-[#B8CFD6] tracking-[0.2em] uppercase">
                Awards Won
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
