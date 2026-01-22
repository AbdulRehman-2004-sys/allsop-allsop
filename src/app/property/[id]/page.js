import Image from "next/image";
import EnquiryForm from "@/components/ui/EnquiryForm";

const PropertyDetailPage = ({ params }) => {
  // Mock data for detail
  const property = {
    id: params.id,
    title: "Luxury Mansion in the Heart of Emirates Hills",
    location: "EMIRATES HILLS, DUBAI",
    price: 45000000,
    beds: 6,
    baths: 8,
    area: "12,500",
    ref: "ASH-S-6523",
    description:
      "Experience the pinnacle of luxury living in this magnificent 6-bedroom mansion located in the prestigious Emirates Hills community. This architecturally stunning property offers expansive living spaces, high-end finishes, and breathtaking views of the golf course.\n\nThe ground floor features multiple formal and informal living areas, a state-of-the-art chef's kitchen, and a private office. Upstairs, you'll find the master suite with a private terrace and five additional ensuite bedrooms. The outdoor area is an entertainer's dream, featuring a massive infinity pool, a fully equipped BBQ area, and manicured gardens.",
    amenities: [
      "Golf Course View",
      "Private Pool",
      "Maid Service",
      "Central A/C",
      "Built-in Wardrobes",
      "Private Garden",
      "Covered Parking",
      "Security",
    ],
    agent: {
      name: "Marcus Aurelius",
      title: "Senior Luxury Consultant",
      image: "https://i.pravatar.cc/150?u=marcus",
      phone: "+971 50 000 0000",
    },
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Gallery Section */}
      <section className="h-[60vh] md:h-[75vh] w-full bg-gray-900 grid grid-cols-4 gap-2 p-2">
        <div className="col-span-4 md:col-span-3 relative overflow-hidden rounded-sm group">
          <Image
            src="/luxury_villa_dubai.png"
            alt="Main Image"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="hidden md:flex flex-col gap-2">
          <div className="h-1/2 relative overflow-hidden rounded-sm group">
            <Image
              src="/luxury_villa_dubai.png"
              alt="Small Image 1"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="h-1/2 relative overflow-hidden rounded-sm group">
            <Image
              src="/luxury_villa_dubai.png"
              alt="Small Image 2"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/20 transition-all">
              <span className="text-white font-bold text-sm tracking-widest uppercase underline">
                VIEW ALL PHOTOS
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-16">
          {/* Main Info */}
          <div className="flex-1">
            <nav className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase mb-6">
              Home / Buy / Residential / {property.location}
            </nav>

            <h1 className="text-4xl md:text-5xl text-[#001e3c] font-outfit mb-4 leading-tight">
              {property.title}
            </h1>
            <p className="text-[#c5a059] font-bold text-sm tracking-widest uppercase mb-10">
              {property.location}
            </p>

            {/* Quick Specs Bar */}
            <div className="grid grid-cols-3 border-y border-gray-100 py-8 mb-12">
              <div className="text-center group cursor-default">
                <p className="text-2xl font-black text-[#001e3c] mb-1 font-outfit">
                  {property.beds}
                </p>
                <p className="text-[10px] text-gray-400 font-black tracking-widest uppercase">
                  Bedrooms
                </p>
              </div>
              <div className="text-center border-x border-gray-100 group cursor-default">
                <p className="text-2xl font-black text-[#001e3c] mb-1 font-outfit">
                  {property.baths}
                </p>
                <p className="text-[10px] text-gray-400 font-black tracking-widest uppercase">
                  Bathrooms
                </p>
              </div>
              <div className="text-center group cursor-default">
                <p className="text-2xl font-black text-[#001e3c] mb-1 font-outfit">
                  {property.area}
                </p>
                <p className="text-[10px] text-gray-400 font-black tracking-widest uppercase">
                  Sq.Ft
                </p>
              </div>
            </div>

            {/* Price section - Mobile only */}
            <div className="lg:hidden mb-12 p-6 bg-[#f4f6f8] rounded-lg">
              <p className="text-xs font-bold text-gray-400 mb-2 tracking-widest">
                ASKING PRICE
              </p>
              <p className="text-4xl font-black text-[#001e3c] font-outfit">
                AED {property.price.toLocaleString()}
              </p>
            </div>

            {/* Description */}
            <div className="mb-16">
              <h3 className="text-xl font-bold text-[#001e3c] mb-6 font-outfit underline decoration-[#c5a059] decoration-2 underline-offset-8">
                Property Description
              </h3>
              <div className="text-gray-600 leading-relaxed font-light whitespace-pre-line space-y-4">
                {property.description}
              </div>
            </div>

            {/* Amenities */}
            <div className="mb-16 bg-[#fcfcfc] p-10 rounded-lg border border-gray-50">
              <h3 className="text-xl font-bold text-[#001e3c] mb-8 font-outfit">
                Key Amenities
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {property.amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-[#c5a059] rounded-full"></div>
                    <span className="text-xs text-[#001e3c] font-semibold tracking-wide">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Enquiry Sidebar */}
          <aside className="w-full lg:w-96">
            <div className="sticky top-28 space-y-8">
              {/* Desktop Price */}
              <div className="hidden lg:block p-8 bg-[#001e3c] text-white rounded-lg shadow-2xl">
                <p className="text-[10px] font-bold text-gray-400 mb-3 tracking-[0.3em] uppercase">
                  ASKING PRICE
                </p>
                <p className="text-4xl font-black font-outfit">
                  AED {property.price.toLocaleString()}
                </p>
                <p className="text-[10px] text-[#c5a059] font-black mt-4 tracking-widest uppercase">
                  REF: {property.ref}
                </p>
              </div>

              <EnquiryForm />

              {/* Agent Card */}
              <div className="p-8 bg-[#f4f6f8] rounded-lg border border-gray-100 flex items-center gap-6 group hover:bg-white transition-all cursor-pointer">
                <div className="relative w-20 h-20 rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all border-2 border-white">
                  <Image
                    src={property.agent.image}
                    alt={property.agent.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-[#001e3c] text-lg">
                    {property.agent.name}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium mb-3">
                    {property.agent.title}
                  </p>
                  <div className="flex gap-4">
                    <button className="text-[#c5a059] group-hover:scale-110 transition-transform">
                      📞
                    </button>
                    <button className="text-[#25D366] group-hover:scale-110 transition-transform">
                      💬
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default PropertyDetailPage;
