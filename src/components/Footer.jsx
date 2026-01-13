const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 px-3 sm:px-4 md:px-6 py-2 sm:py-3 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-4 sticky bottom-0 z-10">
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-wrap w-full lg:w-auto">
        <button className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-300 rounded text-[10px] sm:text-xs md:text-sm hover:bg-gray-50 whitespace-nowrap">
          + Grid
        </button>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-[10px] sm:text-xs md:text-sm text-gray-600 whitespace-nowrap">Bitscale grid only</span>
          <button className="text-gray-600 text-sm sm:text-base md:text-lg leading-none" aria-label="Menu">⋯</button>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-4 ml-0 sm:ml-2 md:ml-4 flex-wrap overflow-x-auto scrollbar-hide">
          <a href="#" className="text-[10px] sm:text-xs md:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">User Engagement...</a>
          <a href="#" className="text-[10px] sm:text-xs md:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">Customer Insights...</a>
          <a href="#" className="text-[10px] sm:text-xs md:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">Audience Interact...</a>
          <a href="#" className="text-[10px] sm:text-xs md:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">Lead Generation...</a>
        </div>
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-wrap w-full lg:w-auto justify-start lg:justify-end">
        <button className="text-gray-600 hover:text-gray-800 text-sm sm:text-base md:text-lg" aria-label="Previous">◀</button>
        <button className="text-gray-600 hover:text-gray-800 text-sm sm:text-base md:text-lg" aria-label="Next">▶</button>
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 border border-red-300 text-red-600 rounded text-[10px] sm:text-xs md:text-sm hover:bg-red-50 whitespace-nowrap">
          <span className="text-red-600 text-xs sm:text-sm">✕</span>
          <span className="hidden md:inline">Kill Run</span>
          <span className="md:hidden">Kill</span>
        </button>
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-300 rounded text-[10px] sm:text-xs md:text-sm hover:bg-gray-50 whitespace-nowrap">
          <span className="text-xs sm:text-sm">🕐</span>
          <span className="hidden md:inline">Auto Run</span>
          <span className="md:hidden">Run</span>
        </button>
        <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-300 rounded text-[10px] sm:text-xs md:text-sm hover:bg-gray-50 whitespace-nowrap">
          <span className="text-xs sm:text-sm">🔄</span>
          <span className="hidden md:inline">Auto Dedupe</span>
          <span className="md:hidden">Dedupe</span>
        </button>
        <button className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-300 rounded text-[10px] sm:text-xs md:text-sm hover:bg-gray-50 whitespace-nowrap">
          B Support
        </button>
      </div>
    </footer>
  );
};

export default Footer;
