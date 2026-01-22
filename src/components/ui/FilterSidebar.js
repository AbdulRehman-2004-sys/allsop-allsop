"use client";

const FilterSidebar = () => {
  return (
    <div className="bg-white p-6 border border-gray-100 rounded-lg sticky top-28 h-fit shadow-sm">
      <h3 className="text-[#001e3c] font-bold text-lg mb-6 flex justify-between items-center">
        Filters
        <span className="text-[10px] text-[#c5a059] font-black tracking-widest cursor-pointer hover:underline">
          RESET
        </span>
      </h3>

      <div className="space-y-8">
        {/* Location Selection */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Location
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="E.g. Dubai Marina"
              className="w-full border-b border-gray-200 py-2 text-sm outline-none focus:border-[#001e3c] transition-colors"
            />
          </div>
        </div>

        {/* Property Type */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Property Type
          </label>
          <div className="flex flex-wrap gap-2">
            {["Apartment", "Villa", "Townhouse", "Penthouse"].map((type) => (
              <button
                key={type}
                className="px-3 py-1.5 border border-gray-100 rounded text-xs text-[#001e3c] hover:bg-[#001e3c] hover:text-white transition-all font-medium"
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Price Range (AED)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              className="w-1/2 border border-gray-100 p-2 text-xs rounded outline-none"
            />
            <input
              type="number"
              placeholder="Max"
              className="w-1/2 border border-gray-100 p-2 text-xs rounded outline-none"
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
            Bedrooms
          </label>
          <div className="grid grid-cols-4 gap-2">
            {["Studio", "1", "2", "3", "4", "5+"].map((bed) => (
              <button
                key={bed}
                className="p-2 border border-gray-100 rounded text-[10px] font-bold text-[#001e3c] hover:border-[#001e3c]"
              >
                {bed}
              </button>
            ))}
          </div>
        </div>

        <button className="btn-primary w-full text-xs tracking-widest py-4">
          APPLY FILTERS
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
