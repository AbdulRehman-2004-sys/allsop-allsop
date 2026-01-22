import Image from "next/image";

const PropertyCard = ({ property }) => {
  return (
    <div className="group cursor-pointer bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={property.image || "/luxury_villa_dubai.png"}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-[#002E53] text-white px-3 py-1.5 text-[10px] font-bold rounded-sm tracking-[0.2em] uppercase">
            FOR {property.type}
          </span>
        </div>
        {property.isPremium && (
          <div className="absolute top-4 right-4 z-10">
            <span className="bg-[#B8CFD6] text-[#002E53] px-3 py-1.5 text-[10px] font-bold rounded-sm tracking-[0.2em] uppercase">
              PREMIUM
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <p className="text-[#B8CFD6] text-[10px] font-bold mb-2 tracking-[0.2em] uppercase">
          {property.location}
        </p>

        <h3 className="text-xl font-bold text-[#002E53] group-hover:text-[#B8CFD6] transition-colors line-clamp-1 mb-4">
          {property.title}
        </h3>

        <div className="grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-[#002E53] leading-none mb-1">
              {property.beds}
            </span>
            <span className="text-[9px] text-[#B8CFD6] font-bold uppercase tracking-widest">
              Beds
            </span>
          </div>
          <div className="flex flex-col border-x border-gray-50 px-4">
            <span className="text-lg font-bold text-[#002E53] leading-none mb-1">
              {property.baths}
            </span>
            <span className="text-[9px] text-[#B8CFD6] font-bold uppercase tracking-widest">
              Baths
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-lg font-bold text-[#002E53] leading-none mb-1">
              {property.area}
            </span>
            <span className="text-[9px] text-[#B8CFD6] font-bold uppercase tracking-widest">
              SQ.FT
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center bg-[#F8FAFB] -mx-6 -mb-6 p-6">
          <p className="text-[#002E53] font-black text-xl">
            AED {property.price?.toLocaleString()}
          </p>
          <button className="text-[10px] font-bold text-[#002E53] border-b-2 border-[#B8CFD6] pb-0.5 tracking-widest uppercase hover:text-[#B8CFD6] transition-colors">
            VIEW DETAILS
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
