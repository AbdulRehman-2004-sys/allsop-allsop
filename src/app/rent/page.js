import FilterSidebar from "@/components/ui/FilterSidebar";
import PropertyCard from "@/components/ui/PropertyCard";

// Mock data for rent listing
const properties = [
  {
    id: 101,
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
  {
    id: 102,
    title: "1BR Apartment, Marina Gate 2",
    location: "DUBAI MARINA, DUBAI",
    beds: 1,
    baths: 2,
    area: "950",
    price: 18000,
    type: "RENT",
    isPremium: false,
    image: "/luxury_villa_dubai.png",
  },
  {
    id: 103,
    title: "Cozy Studio, JLT",
    location: "JUMEIRAH LAKE TOWERS, DUBAI",
    beds: "Studio",
    baths: 1,
    area: "550",
    price: 6500,
    type: "RENT",
    isPremium: false,
    image: "/luxury_villa_dubai.png",
  },
  {
    id: 104,
    title: "Townhouse, Maple 2",
    location: "DUBAI HILLS ESTATE, DUBAI",
    beds: 3,
    baths: 4,
    area: "2,400",
    price: 22000,
    type: "RENT",
    isPremium: false,
    image: "/luxury_villa_dubai.png",
  },
];

export default function RentPage() {
  return (
    <div className="bg-[#fcfcfc] min-h-screen py-16">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <nav className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-4">
            Home / Rent / Residential
          </nav>
          <h1 className="text-4xl md:text-5xl text-[#001e3c] font-outfit">
            Properties For Rent in Dubai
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
                  MONTHLY
                </button>
                <button className="text-[10px] font-bold text-gray-400 hover:text-[#001e3c] transition-colors pb-1">
                  YEARLY
                </button>
              </div>
              <select className="text-[10px] font-bold text-[#001e3c] bg-transparent outline-none cursor-pointer">
                <option>SORT: FEATURED</option>
                <option>PRICE: LOW TO HIGH</option>
                <option>PRICE: HIGH TO LOW</option>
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
