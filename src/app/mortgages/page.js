import Image from "next/image";

export default function Mortgages() {
  const mortgageTypes = [
    {
      title: "Residential Mortgages",
      description: "Find the best rates for your dream home in Dubai.",
      icon: "🏠",
    },
    {
      title: "Investment Mortgages",
      description:
        "Maximize your returns with tailored financing for buy-to-let properties.",
      icon: "📈",
    },
    {
      title: "Commercial Mortgages",
      description:
        "Fuel your business growth with specialized commercial real estate loans.",
      icon: "🏢",
    },
    {
      title: "Non-Resident Mortgages",
      description: "Dedicated mortgage solutions for overseas investors.",
      icon: "🌍",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury_villa_dubai.png"
            alt="Dubai Mortgages"
            fill
            className="object-cover brightness-[0.6]"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl mb-6 font-outfit uppercase tracking-tight">
            Dubai Mortgages
          </h1>
          <p className="text-xl max-w-2xl mx-auto font-light text-gray-200">
            Tailored mortgage solutions to help you secure the property of your
            dreams.
          </p>
        </div>
      </section>

      {/* Calculator Placeholder Section */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white p-12 rounded-lg shadow-xl border border-gray-100 text-center">
            <span className="text-[#c5a059] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              FINANCIAL TOOLS
            </span>
            <h2 className="text-3xl font-outfit text-[#001e3c] mb-6 uppercase">
              Mortgage Calculator
            </h2>
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg text-gray-400">
              [ Interactive Mortgage Calculator Coming Soon ]
            </div>
            <p className="mt-8 text-gray-600 font-light">
              Get an instant estimate of your monthly repayments and find out
              how much you could borrow.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#001e3c] font-outfit uppercase tracking-wider mb-4">
              Our Mortgage Expertise
            </h2>
            <div className="w-24 h-1 bg-[#c5a059] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mortgageTypes.map((type, index) => (
              <div
                key={index}
                className="p-8 border border-gray-100 rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-6">{type.icon}</div>
                <h3 className="text-lg font-bold text-[#001e3c] mb-3 uppercase font-outfit">
                  {type.title}
                </h3>
                <p className="text-gray-600 text-sm font-light">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#001e3c] text-white">
        <div className="container mx-auto px-6 flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl mb-8 font-outfit uppercase tracking-widest text-center">
            Ready to <span className="text-[#c5a059]">Apply</span>?
          </h2>
          <button className="btn-primary px-12 py-4 tracking-widest uppercase font-bold">
            Book a Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
