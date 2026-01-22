import Image from "next/image";

export default function PrivateOffice() {
  const bespokeServices = [
    {
      title: "Wealth Management",
      description:
        "Strategic real estate advice for wealth preservation and growth.",
      icon: "💎",
    },
    {
      title: "Portfolio Management",
      description: "Comprehensive management of global real estate portfolios.",
      icon: "📁",
    },
    {
      title: "Acquisitions",
      description: "Exclusive access to off-market premium assets.",
      icon: "🤝",
    },
    {
      title: "Development Advisory",
      description: "Expert guidance on high-end development projects.",
      icon: "🏗️",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury_villa_dubai.png"
            alt="Private Office"
            fill
            className="object-cover brightness-[0.5]"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <span className="text-[#c5a059] font-bold tracking-[0.4em] uppercase text-xs mb-6 block">
            ALLSOPP & ALLSOPP
          </span>
          <h1 className="text-5xl md:text-7xl mb-6 font-outfit uppercase">
            Private Office
          </h1>
          <p className="text-xl max-w-2xl mx-auto font-light text-gray-300">
            A bespoke service dedicated to our high-net-worth clients, providing
            unparalleled expertise and discretion.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {bespokeServices.map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-[#001e3c] font-outfit uppercase tracking-wider">
                  {service.title}
                </h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-[#001e3c] text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl mb-8 font-outfit uppercase tracking-widest">
            Experience the <span className="text-[#c5a059]">Difference</span>
          </h2>
          <p className="max-w-xl mx-auto mb-12 text-gray-400 font-light">
            Contact our private office team today for a confidential discussion
            about your real estate requirements.
          </p>
          <button className="btn-primary px-12 py-4 tracking-[0.2em] font-bold uppercase transition-transform hover:scale-105">
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}
