const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-3 sm:px-4 md:px-6 py-2 sm:py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
      <div className="text-xs sm:text-sm md:text-base font-medium text-gray-400 truncate w-full sm:w-auto">
        <span className="hidden md:inline">Workbook - Bitscale UX /UI testing flow / </span>
        <span className="md:hidden">Bitscale grid only</span>
        <span className="text-black"> <span className="hidden sm:inline">Bitscale grid only</span></span>
      </div>
      <div className="flex items-center gap-2 sm:gap-4 md:gap-6 flex-wrap w-full sm:w-auto">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-24 sm:w-32 md:w-48 bg-gray-200 rounded-full h-1.5 sm:h-2 relative">
            <div className="bg-blue-600 h-1.5 sm:h-2 rounded-full" style={{ width: '10%' }}></div>
          </div>
          <span className="text-[10px] sm:text-xs text-gray-600 whitespace-nowrap">Grid running</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Resource Display Box */}
          <div className="relative flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-green-100 rounded-lg">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="10" r="3.5" strokeWidth="1.5" fill="currentColor" opacity="0.3" />
              <circle cx="12" cy="14" r="3.5" strokeWidth="1.5" fill="currentColor" />
            </svg>
            <span className="text-[10px] sm:text-xs md:text-sm text-green-700 font-medium whitespace-nowrap">500/500</span>
            
            {/* Free Button overlapping */}
            <button className="ml-1 sm:ml-2 px-2 sm:px-3 py-0.5 sm:py-1 bg-green-600 text-white text-[10px] sm:text-xs md:text-sm rounded-lg font-medium whitespace-nowrap hover:bg-green-700 -mr-2">
              Free
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
