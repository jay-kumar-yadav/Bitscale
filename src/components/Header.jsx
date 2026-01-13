import { useState } from 'react';

const Header = ({ darkMode, setDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gradient-to-r from-white to-gray-50 border-gray-200'} border-b transition-colors shadow-sm`}>
      <div className="px-3 sm:px-4 md:px-6 py-3 sm:py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        {/* Mobile: Title with Icon */}
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <div className={`sm:hidden flex items-center justify-center w-8 h-8 rounded-lg ${darkMode ? 'bg-blue-600' : 'bg-blue-500'} shadow-md`}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="flex-1 sm:flex-none">
            <div className={`text-sm sm:text-sm md:text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} truncate`}>
              <span className="hidden md:inline">Workbook - Bitscale UX /UI testing flow / </span>
              <span className="md:hidden">Bitscale grid only</span>
              <span className={`${darkMode ? 'text-gray-300' : 'text-gray-500'} font-normal hidden sm:inline md:hidden`}> <span className="hidden sm:inline">Bitscale grid only</span></span>
            </div>
            {/* Mobile: Subtitle */}
            <div className={`sm:hidden text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'} mt-0.5`}>
              Workbook Dashboard
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6 flex-wrap w-full sm:w-auto justify-between sm:justify-end">
          {/* Mobile: Quick Stats Bar */}
          <div className="sm:hidden flex items-center gap-2 flex-1 min-w-0">
            <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-50 rounded-lg border border-blue-200">
              <div className="w-16 bg-gray-200 rounded-full h-1.5 relative overflow-hidden">
                <div className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" style={{ width: '10%' }}></div>
              </div>
              <span className="text-[10px] text-blue-700 font-medium whitespace-nowrap">Running</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-lg border border-green-200">
              <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="10" r="3.5" strokeWidth="1.5" fill="currentColor" opacity="0.3" />
                <circle cx="12" cy="14" r="3.5" strokeWidth="1.5" fill="currentColor" />
              </svg>
              <span className="text-[10px] text-green-700 font-semibold">500/500</span>
            </div>
          </div>

          {/* Mobile Menu Button - Enhanced */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`sm:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 ${darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 shadow-sm'} ${isMenuOpen ? 'ring-2 ring-blue-500' : ''}`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop/Tablet View */}
          <div className="hidden sm:flex items-center gap-2 sm:gap-3 md:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className={`w-24 sm:w-32 md:w-48 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-1.5 sm:h-2 relative`}>
                <div className="bg-blue-600 h-1.5 sm:h-2 rounded-full transition-all duration-300" style={{ width: '10%' }}></div>
              </div>
              <span className={`text-[10px] sm:text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'} whitespace-nowrap`}>Grid running</span>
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
                <button className="ml-1 sm:ml-2 px-2 sm:px-3 py-0.5 sm:py-1 bg-green-600 text-white text-[10px] sm:text-xs md:text-sm rounded-lg font-medium whitespace-nowrap hover:bg-green-700 transition-colors -mr-2">
                  Free
                </button>
              </div>
              
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                aria-label="Toggle dark mode"
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu - Enhanced */}
      {isMenuOpen && (
        <div className={`sm:hidden border-t ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gradient-to-b from-white to-gray-50'} transition-all duration-300 animate-fade-in`}>
          <div className="px-4 py-4 space-y-3">
            {/* Grid running - Enhanced */}
            <div className={`flex items-center gap-3 px-4 py-3 ${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-xl border ${darkMode ? 'border-gray-600' : 'border-blue-200'} shadow-sm`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-blue-400' : 'bg-blue-600'} animate-pulse`}></div>
                  <span className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-blue-900'}`}>Grid Status</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 relative overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300 shadow-sm" style={{ width: '10%' }}></div>
                </div>
                <span className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-blue-600'} mt-1 block`}>10% Complete</span>
              </div>
            </div>

            {/* Resource Display Box - Enhanced */}
            <div className={`relative flex items-center justify-between gap-3 px-4 py-3 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200'} rounded-xl border shadow-sm`}>
              <div className="flex items-center gap-3">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${darkMode ? 'bg-green-800' : 'bg-green-500'} shadow-md`}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="10" r="3.5" strokeWidth="1.5" fill="currentColor" opacity="0.3" />
                    <circle cx="12" cy="14" r="3.5" strokeWidth="1.5" fill="currentColor" />
                  </svg>
                </div>
                <div>
                  <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-green-600'} mb-0.5`}>Credits</div>
                  <div className={`text-base font-bold ${darkMode ? 'text-white' : 'text-green-700'}`}>500/500</div>
                </div>
              </div>
              
              {/* Free Button - Enhanced */}
              <button className={`px-4 py-2 ${darkMode ? 'bg-green-600 hover:bg-green-700' : 'bg-green-600 hover:bg-green-700'} text-white text-sm font-semibold rounded-xl whitespace-nowrap shadow-md transition-all duration-200 transform hover:scale-105`}>
                Free
              </button>
            </div>

            {/* Dark Mode Toggle - Mobile */}
            <div className={`flex items-center justify-between px-4 py-3 ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} rounded-xl border`}>
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
                <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${darkMode ? 'bg-blue-600' : 'bg-gray-300'}`}
                aria-label="Toggle dark mode"
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ${darkMode ? 'translate-x-6' : 'translate-x-0'}`}></span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
