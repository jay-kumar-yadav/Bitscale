const Toolbar = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-3 sm:px-4 md:px-6 py-2 sm:py-3 flex items-center gap-0 flex-wrap overflow-x-auto scrollbar-hide">
      {/* Load Data Button */}
      <div className="relative flex items-center gap-2 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg text-xs sm:text-sm whitespace-nowrap border-r border-gray-300 pr-3 sm:pr-4">
        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <span className="text-gray-700 font-medium">Load Data</span>
        <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-500 ml-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
        <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-blue-600 text-white text-[8px] sm:text-[10px] rounded-full flex items-center justify-center font-semibold">1</span>
      </div>

      {/* 2000 Rows */}
      <div className="relative flex items-center gap-2 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg text-xs sm:text-sm whitespace-nowrap border-r border-gray-300 pr-3 sm:pr-4 ml-2 sm:ml-4">
        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span className="text-gray-700 font-medium">2000 Rows</span>
        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-600 rounded-full"></span>
      </div>

      {/* 16/20 Columns */}
      <div className="relative flex items-center gap-2 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg text-xs sm:text-sm whitespace-nowrap border-r border-gray-300 pr-3 sm:pr-4 ml-2 sm:ml-4">
        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9h18" />
        </svg>
        <span className="text-gray-700 font-medium">16/20 Columns</span>
        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-600 rounded-full"></span>
      </div>

      {/* Sort by */}
      <div className="relative flex items-center gap-2 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg text-xs sm:text-sm whitespace-nowrap border-r border-gray-300 pr-3 sm:pr-4 ml-2 sm:ml-4">
        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
        <span className="text-gray-700 font-medium">Sort by</span>
        <span className="absolute -top-1 -right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-600 rounded-full"></span>
      </div>

      {/* Filter */}
      <div className="relative flex items-center gap-2 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg text-xs sm:text-sm whitespace-nowrap ml-2 sm:ml-4">
        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        <span className="text-gray-700 font-medium">Filter</span>
        <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-blue-600 text-white text-[8px] sm:text-[10px] rounded-full flex items-center justify-center font-semibold">1</span>
      </div>
    </div>
  );
};

export default Toolbar;
