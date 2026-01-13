const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sticky bottom-0 z-10">
      <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
        <button className="px-2 sm:px-3 py-1.5 border border-gray-300 rounded text-xs sm:text-sm hover:bg-gray-50 whitespace-nowrap">
          + Grid
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">Bitscale grid only</span>
          <button className="text-gray-600 text-base sm:text-lg leading-none" aria-label="Menu">⋯</button>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 ml-0 sm:ml-4 flex-wrap">
          <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">User Engagement...</a>
          <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">Customer Insights...</a>
          <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">Audience Interact...</a>
          <a href="#" className="text-xs sm:text-sm text-gray-600 hover:text-gray-800 whitespace-nowrap">Lead Generation...</a>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
        <button className="text-gray-600 hover:text-gray-800 text-base sm:text-lg" aria-label="Previous">◀</button>
        <button className="text-gray-600 hover:text-gray-800 text-base sm:text-lg" aria-label="Next">▶</button>
        <button className="flex items-center gap-2 px-2 sm:px-3 py-1.5 border border-red-300 text-red-600 rounded text-xs sm:text-sm hover:bg-red-50 whitespace-nowrap">
          <span className="text-red-600">✕</span>
          <span className="hidden sm:inline">Kill Run</span>
          <span className="sm:hidden">Kill</span>
        </button>
        <button className="flex items-center gap-2 px-2 sm:px-3 py-1.5 border border-gray-300 rounded text-xs sm:text-sm hover:bg-gray-50 whitespace-nowrap">
          <span>🕐</span>
          <span className="hidden sm:inline">Auto Run</span>
          <span className="sm:hidden">Run</span>
        </button>
        <button className="flex items-center gap-2 px-2 sm:px-3 py-1.5 border border-gray-300 rounded text-xs sm:text-sm hover:bg-gray-50 whitespace-nowrap">
          <span>🔄</span>
          <span className="hidden sm:inline">Auto Dedupe</span>
          <span className="sm:hidden">Dedupe</span>
        </button>
        <button className="px-2 sm:px-3 py-1.5 border border-gray-300 rounded text-xs sm:text-sm hover:bg-gray-50 whitespace-nowrap">
          B Support
        </button>
      </div>
    </footer>
  );
};

export default Footer;
