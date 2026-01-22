import Image from "next/image";

export default function Insights() {
  const articles = [
    {
      category: "MARKET REPORT",
      title: "Dubai Q4 2025 Market Insights: Record Growth",
      excerpt:
        "An in-depth look at the trends and figures that defined the last quarter of the year.",
      date: "Jan 15, 2026",
      image: "/luxury_villa_dubai.png",
    },
    {
      category: "NEWS",
      title: "New Golden Visa Regulations for Investors",
      excerpt:
        "What the latest changes mean for property owners and international investors in the UAE.",
      date: "Jan 10, 2026",
      image: "/luxury_villa_dubai.png",
    },
    {
      category: "VIDEO",
      title: "The Future of Luxury Living in Palm Jumeirah",
      excerpt:
        "Watch our exclusive interview with top developers about upcoming luxury projects.",
      date: "Jan 05, 2026",
      image: "/luxury_villa_dubai.png",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-24 bg-[#001e3c] text-white">
        <div className="container mx-auto px-6 text-center">
          <span className="text-[#c5a059] font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
            MARKET KNOWLEDGE
          </span>
          <h1 className="text-5xl md:text-7xl mb-8 font-outfit uppercase tracking-tight">
            Insights <span className="font-light italic">&</span> Media
          </h1>
          <p className="text-xl max-w-2xl mx-auto font-light text-gray-400">
            Your source for the latest real estate news, market reports, and
            data from Dubai.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="relative h-[500px] w-full group overflow-hidden rounded-xl shadow-2xl mb-24 cursor-pointer">
            <Image
              src="/luxury_villa_dubai.png"
              alt="Featured Insight"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001e3c]/90 to-transparent"></div>
            <div className="absolute bottom-12 left-12 max-w-2xl">
              <span className="bg-[#c5a059] text-white px-4 py-1 text-[10px] font-bold tracking-widest uppercase rounded-full mb-6 inline-block">
                LATEST REPORT
              </span>
              <h2 className="text-4xl md:text-5xl text-white font-outfit uppercase mb-6 leading-tight">
                2026 Dubai Property <br />
                Market Forecast
              </h2>
              <p className="text-gray-300 font-light mb-8">
                Discover our expert predictions for the year ahead and where the
                biggest opportunities lie.
              </p>
              <button className="flex items-center gap-4 text-white font-bold tracking-widest uppercase group-hover:gap-6 transition-all duration-300">
                READ FULL REPORT <span className="text-2xl">→</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {articles.map((article, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative h-64 w-full overflow-hidden rounded-lg mb-8 shadow-md">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md text-[#001e3c] px-3 py-1 text-[9px] font-bold tracking-widest uppercase rounded-sm">
                      {article.category}
                    </span>
                  </div>
                </div>
                <p className="text-[#c5a059] font-bold text-[10px] tracking-[0.2em] mb-4 uppercase">
                  {article.date}
                </p>
                <h3 className="text-2xl font-outfit text-[#001e3c] mb-4 uppercase group-hover:text-[#c5a059] transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-500 font-light text-sm leading-relaxed mb-6">
                  {article.excerpt}
                </p>
                <button className="text-[#001e3c] font-black text-xs tracking-widest uppercase border-b-2 border-transparent hover:border-[#c5a059] pb-2 transition-all">
                  LEARN MORE
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-24 bg-[#f8f9fa] border-t border-gray-100">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl font-outfit text-[#001e3c] mb-6 uppercase tracking-widest">
            Stay Informed
          </h2>
          <p className="text-gray-500 font-light mb-12">
            Receive monthly market updates and exclusive real estate insights
            directly to your inbox.
          </p>
          <form className="flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-grow px-8 py-5 border border-gray-200 focus:outline-none focus:border-[#c5a059] transition-colors bg-white rounded-sm"
            />
            <button className="btn-primary px-12 py-5 uppercase font-bold tracking-[0.1em]">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
