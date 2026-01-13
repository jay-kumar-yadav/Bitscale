const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="text-sm font-medium text-gray-400 truncate">
        Workbook - Bitscale UX /UI testing flow / <span className="text-black">Bitscale grid only</span>
      </div>
      <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-32 sm:w-48 bg-gray-200 rounded-full h-2 relative">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '10%' }}></div>
          </div>
          <span className="text-xs text-gray-600 whitespace-nowrap">Grid running</span>
        </div>
        <div className="flex items-center gap-3">
          
          {/* Resource Display Box */}
          <div className="relative flex items-center gap-2 px-2 sm:px-3 py-1.5 bg-green-100 rounded-lg">
            <svg className="w-4 h-4 text-green-700 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="10" r="3.5" strokeWidth="1.5" fill="currentColor" opacity="0.3" />
              <circle cx="12" cy="14" r="3.5" strokeWidth="1.5" fill="currentColor" />
            </svg>
            <span className="text-xs sm:text-sm text-green-700 font-medium whitespace-nowrap">500/500</span>
            
            {/* Free Button overlapping */}
            <button className="ml-2 px-2 sm:px-3 py-1 bg-green-600 text-white text-xs sm:text-sm rounded-lg font-medium whitespace-nowrap hover:bg-green-700 -mr-2">
              Free
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
