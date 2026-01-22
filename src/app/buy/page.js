import FilterSidebar from "@/components/ui/FilterSidebar";
import PropertyCard from "@/components/ui/PropertyCard";

// Mock data for listing
const properties = [
  {
    id: 1,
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
    id: 2,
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
    id: 3,
    title: "Beachfront Apartment, Marina",
    location: "DUBAI MARINA, DUBAI",
    beds: 2,
    baths: 3,
    area: "1,800",
    price: 2500000,
    type: "SALE",
    isPremium: false,
    image: "/luxury_villa_dubai.png",
  },
  {
    id: 4,
    title: "Garden Home, Frond M",
    location: "PALM JUMEIRAH, DUBAI",
    beds: 4,
    baths: 5,
    area: "5,000",
    price: 15500000,
    type: "SALE",
    isPremium: true,
    image: "/luxury_villa_dubai.png",
  },
  {
    id: 5,
    title: "Stylish Loft, Downtown",
    location: "DOWNTOWN DUBAI",
    beds: 1,
    baths: 2,
    area: "1,100",
    price: 1900000,
    type: "SALE",
    isPremium: false,
    image: "/luxury_villa_dubai.png",
  },
  {
    id: 6,
    title: "Mansion, Jumeirah Golf Estates",
    location: "JURMEIRAH GOLF ESTATES",
    beds: 7,
    baths: 9,
    area: "18,000",
    price: 65000000,
    type: "SALE",
    isPremium: true,
    image: "/luxury_villa_dubai.png",
  },
];

export default function BuyPage() {
  return (
    <div className="bg-[#fcfcfc] min-h-screen py-16">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <nav className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-4">
            Home / Buy / Residential
          </nav>
          <h1 className="text-4xl md:text-5xl text-[#001e3c] font-outfit">
            Properties For Sale in Dubai
          </h1>
          <p className="text-gray-500 mt-4 font-light">
            Showing {properties.length} results
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0">
            <FilterSidebar />
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
              <div className="flex gap-4">
                <button className="text-[10px] font-bold text-[#001e3c] border-b-2 border-[#c5a059] pb-1">
                  ALL
                </button>
                <button className="text-[10px] font-bold text-gray-400 hover:text-[#001e3c] transition-colors pb-1">
                  APARTMENTS
                </button>
                <button className="text-[10px] font-bold text-gray-400 hover:text-[#001e3c] transition-colors pb-1">
                  VILLAS
                </button>
              </div>
              <select className="text-[10px] font-bold text-[#001e3c] bg-transparent outline-none cursor-pointer">
                <option>SORT: FEATURED</option>
                <option>PRICE: LOW TO HIGH</option>
                <option>PRICE: HIGH TO LOW</option>
                <option>NEWEST FIRST</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="mt-16 flex justify-center">
              <button className="btn-outline px-12 text-sm tracking-widest">
                LOAD MORE PROPERTIES
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
