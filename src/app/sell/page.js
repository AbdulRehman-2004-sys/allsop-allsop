import Image from "next/image";

export default function Sell() {
  const processSteps = [
    {
      title: "Valuation",
      text: "Our experts provide an accurate valuation based on current market data.",
      icon: "📋",
    },
    {
      title: "Marketing",
      text: "Your property is listed on all major portals with professional photography.",
      icon: "📢",
    },
    {
      title: "Viewings",
      text: "We manage all viewings and screen potential buyers/tenants.",
      icon: "👀",
    },
    {
      title: "Closing",
      text: "We handle the paperwork and progression to ensure a smooth sale.",
      icon: "✅",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury_villa_dubai.png"
            alt="Sell your property"
            fill
            className="object-cover brightness-[0.4]"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl mb-6 font-outfit uppercase tracking-tighter">
            Sell With <span className="text-[#c5a059]">Expertise</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto font-light text-gray-300">
            List your property with Dubai's most awarded real estate agency and
            reach thousands of qualified buyers.
          </p>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Form Side */}
            <div className="lg:w-1/2">
              <div className="bg-[#001e3c] p-12 rounded-xl text-white shadow-2xl">
                <h2 className="text-3xl font-outfit uppercase mb-8 tracking-widest">
                  Book a Valuation
                </h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                      type="text"
                      placeholder="First Name"
                      className="w-full bg-white/10 border border-white/20 px-6 py-4 focus:outline-none focus:border-[#c5a059] transition-colors rounded-sm text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="w-full bg-white/10 border border-white/20 px-6 py-4 focus:outline-none focus:border-[#c5a059] transition-colors rounded-sm text-sm"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-white/10 border border-white/20 px-6 py-4 focus:outline-none focus:border-[#c5a059] transition-colors rounded-sm text-sm"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-white/10 border border-white/20 px-6 py-4 focus:outline-none focus:border-[#c5a059] transition-colors rounded-sm text-sm"
                  />
                  <select className="w-full bg-white/10 border border-white/20 px-6 py-4 focus:outline-none focus:border-[#c5a059] transition-colors rounded-sm text-sm text-gray-400">
                    <option>Property Area</option>
                    <option>Palm Jumeirah</option>
                    <option>Dubai Hills</option>
                    <option>Downtown Dubai</option>
                  </select>
                  <textarea
                    placeholder="Message (Optional)"
                    rows="4"
                    className="w-full bg-white/10 border border-white/20 px-6 py-4 focus:outline-none focus:border-[#c5a059] transition-colors rounded-sm text-sm"
                  ></textarea>
                  <button className="w-full bg-[#c5a059] text-white py-5 font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-[#001e3c] transition-all duration-500 rounded-sm shadow-lg">
                    Submit Request
                  </button>
                </form>
              </div>
            </div>

            {/* Info Side */}
            <div className="lg:w-1/2 flex flex-col justify-center">
              <span className="text-[#c5a059] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                WHY SELL WITH US?
              </span>
              <h2 className="text-4xl text-[#001e3c] font-outfit mb-12 uppercase leading-tight">
                Global Reach, <br />
                Local Expertise.
              </h2>
              <ul className="space-y-10">
                <li className="flex gap-6">
                  <div className="w-12 h-12 bg-[#f4f6f8] rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                    ✨
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#001e3c] mb-2 uppercase font-outfit">
                      Award Winning Marketing
                    </h4>
                    <p className="text-gray-500 font-light text-sm">
                      Our in-house media team ensures your property is presented
                      in its best light.
                    </p>
                  </div>
                </li>
                <li className="flex gap-6">
                  <div className="w-12 h-12 bg-[#f4f6f8] rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                    📊
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#001e3c] mb-2 uppercase font-outfit">
                      Market Data Leader
                    </h4>
                    <p className="text-gray-500 font-light text-sm">
                      We use real-time transaction data to price your property
                      correctly.
                    </p>
                  </div>
                </li>
                <li className="flex gap-6">
                  <div className="w-12 h-12 bg-[#f4f6f8] rounded-full flex items-center justify-center flex-shrink-0 text-2xl">
                    👥
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#001e3c] mb-2 uppercase font-outfit">
                      Qualified Leads
                    </h4>
                    <p className="text-gray-500 font-light text-sm">
                      Access to our database of over 50,000 active property
                      seekers.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-[#001e3c] text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-outfit uppercase tracking-widest mb-6">
              The Selling Process
            </h2>
            <div className="w-24 h-1 bg-[#c5a059] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500 inline-block">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold mb-4 uppercase font-outfit tracking-wider">
                  {step.title}
                </h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
