import Image from "next/image";

export default function Careers() {
  const values = [
    {
      title: "Integrity",
      text: "We believe in transparency and honesty in every interaction.",
      icon: "⚖️",
    },
    {
      title: "Excellence",
      text: "We strive to be the best in everything we do, every single day.",
      icon: "⭐",
    },
    {
      title: "Innovation",
      text: "We embrace new technologies and ways of working.",
      icon: "💡",
    },
    {
      title: "Teamwork",
      text: "We support each other to achieve our collective goals.",
      icon: "🤝",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury_villa_dubai.png"
            alt="Careers at Allsopp & Allsopp"
            fill
            className="object-cover brightness-[0.5]"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <span className="text-[#c5a059] font-bold tracking-[0.4em] uppercase text-xs mb-6 block">
            JOIN THE TEAM
          </span>
          <h1 className="text-5xl md:text-8xl mb-8 font-outfit uppercase tracking-tighter">
            Your Future <span className="font-light italic">Starts</span> Here
          </h1>
          <p className="text-xl max-w-2xl mx-auto font-light text-gray-300">
            Be part of Dubai's multi-award winning real estate agency and take
            your career to the next level.
          </p>
          <div className="mt-12 flex justify-center gap-6">
            <button className="btn-primary px-10 py-4 uppercase font-bold tracking-widest">
              View Vacancies
            </button>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <span className="text-[#c5a059] font-bold tracking-[0.3em] uppercase text-xs mb-4 block text-left">
                OUR CULTURE
              </span>
              <h2 className="text-4xl md:text-5xl text-[#001e3c] font-outfit mb-8 uppercase leading-tight">
                Work with the Best <br />
                In the Business
              </h2>
              <p className="text-gray-600 font-light text-lg mb-8 leading-relaxed">
                At Allsopp & Allsopp, we don't just sell property; we build
                careers. Our team is our greatest asset, and we provide the
                training, tools, and environment needed to succeed in the
                fast-paced Dubai property market.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-3xl font-bold text-[#001e3c] mb-1 font-outfit">
                    300+
                  </h4>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">
                    Team Members
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-[#001e3c] mb-1 font-outfit">
                    20+
                  </h4>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">
                    Nationalities
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/luxury_villa_dubai.png"
                alt="Our Culture"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-[#f4f6f8]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#001e3c] font-outfit uppercase tracking-wider">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white p-10 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="text-4xl mb-6">{v.icon}</div>
                <h3 className="text-xl font-bold text-[#001e3c] mb-4 font-outfit tracking-wide">
                  {v.title}
                </h3>
                <p className="text-gray-500 font-light text-sm leading-relaxed">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#001e3c] text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl mb-10 font-outfit uppercase tracking-widest">
            Don't Just <span className="text-[#c5a059]">Dream</span> About It,
            Join Us.
          </h2>
          <button className="bg-white text-[#001e3c] px-12 py-5 font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-[#c5a059] hover:text-white transition-all duration-500 shadow-xl">
            Apply Now
          </button>
        </div>
      </section>
    </div>
  );
}
