const Footer = ({ darkMode = false }) => {
  return (
    <footer className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-t ${darkMode ? 'border-gray-700' : 'border-gray-300'} sticky bottom-0 z-10`}>
      {/* Desktop Version - Full Layout */}
      <div className="hidden md:block">
        <div className="px-6 py-3 flex items-center justify-between gap-4">
          {/* Left Section */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* Add Grid Button */}
            <button className={`px-3 py-1.5 ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} border rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-1 flex-shrink-0`}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>+ Grid</span>
            </button>

            {/* Grid Name - Blue text (active state) */}
            <span className={`text-sm font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'} whitespace-nowrap flex-shrink-0`}>
              Bitscale grid only
            </span>

            {/* Navigation Links */}
            <div className="flex items-center gap-4 ml-4 flex-shrink-0">
              <a href="#" className={`text-xs ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'} transition-colors whitespace-nowrap flex-shrink-0`}>
                User Engagement...
              </a>
              <a href="#" className={`text-xs ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'} transition-colors whitespace-nowrap flex-shrink-0`}>
                Customer Insights...
              </a>
              <a href="#" className={`text-xs ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'} transition-colors whitespace-nowrap flex-shrink-0`}>
                Audience Interact...
              </a>
              <a href="#" className={`text-xs ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'} transition-colors whitespace-nowrap flex-shrink-0`}>
                Lead Generation...
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* Navigation Arrows - Simple chevrons */}
            <button className={`${darkMode ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'} text-base lg:text-lg transition-colors flex-shrink-0 p-1`} aria-label="Previous" title="Previous">
              ◀
            </button>
            <button className={`${darkMode ? 'text-gray-700 hover:text-gray-500' : 'text-gray-600 hover:text-gray-800'} text-base lg:text-lg transition-colors flex-shrink-0 p-1`} aria-label="Next" title="Next">
              ▶
            </button>

            {/* Kill Run Button - Red */}
            <button className={`flex items-center gap-1.5 px-4 py-2 ${darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'} text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 border rounded-xl bg-gray-200`}>
              Kill Run
            </button>

            {/* Auto Run Button - with blue dot indicator */}
            <button className={`relative flex items-center gap-1.5 px-4 py-2 ${darkMode ? 'text-gray-300 hover:text-gray-200' : 'text-gray-700 hover:text-gray-800'} text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 border rounded-xl bg-gray-200`}>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full"></span>
              Auto Run
            </button>

            {/* Auto Dedupe Button - with blue dot indicator */}
            <button className={`relative flex items-center gap-1.5 px-4 py-2 ${darkMode ? 'text-gray-300 hover:text-gray-200' : 'text-gray-700 hover:text-gray-800'} text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 border rounded-xl bg-gray-200`}>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full"></span>
              Auto Dedupe
            </button>

            {/* Support Button */}
            <button className={`px-4 py-2 ${darkMode ? 'text-gray-300 hover:text-gray-200' : 'text-gray-700 hover:text-gray-800'} text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 flex-shrink-0 border rounded-xl bg-gray-200`}>
              Support
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Version - Only 4 Buttons */}
      <div className="md:hidden overflow-x-auto scrollbar-hide">
        <div className="px-2 py-2.5 flex items-center justify-center gap-2 min-w-max">
          {/* Kill Run Button - Red */}
          <button className={`flex items-center justify-center gap-1.5 px-3 py-2 ${darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'} text-xs font-medium transition-colors whitespace-nowrap flex-shrink-0 border rounded-xl ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-200'}`}>
            Kill Run
          </button>

          {/* Auto Run Button - with blue dot indicator */}
          <button className={`relative flex items-center justify-center gap-1.5 px-3 py-2 ${darkMode ? 'text-gray-300 hover:text-gray-200' : 'text-gray-700 hover:text-gray-800'} text-xs font-medium transition-colors whitespace-nowrap flex-shrink-0 border rounded-xl ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-200'}`}>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full"></span>
            Auto Run
          </button>

          {/* Auto Dedupe Button - with blue dot indicator */}
          <button className={`relative flex items-center justify-center gap-1.5 px-3 py-2 ${darkMode ? 'text-gray-300 hover:text-gray-200' : 'text-gray-700 hover:text-gray-800'} text-xs font-medium transition-colors whitespace-nowrap flex-shrink-0 border rounded-xl ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-200'}`}>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full"></span>
            Auto Dedupe
          </button>

          {/* Support Button */}
          <button className={`flex items-center justify-center gap-1.5 px-3 py-2 ${darkMode ? 'text-gray-300 hover:text-gray-200' : 'text-gray-700 hover:text-gray-800'} text-xs font-medium transition-colors whitespace-nowrap flex-shrink-0 border rounded-xl ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-200'}`}>
            Support
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
