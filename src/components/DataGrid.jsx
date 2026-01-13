import { getCompanyLogo } from '../utils/companyLogos';

const DataGrid = ({ data }) => {
  return (
    <div className="bg-white overflow-x-auto">
      <table className="w-full min-w-[800px] sm:min-w-[1200px]">
        <thead className="bg-gray-50 border-t-2 border-blue-500 sticky top-0 z-10">
          <tr>
            <th className="px-2 sm:px-4 py-3 text-left w-12 border-r border-b border-gray-200">
              <div className="flex gap-2">
                <input type="checkbox" className="rounded border-gray-300" aria-label="Select all" />
                <span className="text-gray-400 text-xs sm:text-sm">▶</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-3 text-left text-xs sm:text-sm font-medium text-gray-700 min-w-[150px] sm:min-w-[200px] border-r border-b border-gray-200">
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 7V3H4v18h16V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
                </svg>
                <span className="hidden sm:inline">Imported Data</span>
                <span className="sm:hidden">Data</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-3 text-left text-xs sm:text-sm font-medium text-gray-700 min-w-[120px] sm:min-w-[180px] border-r border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="relative inline-block">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="absolute -top-0.5 -right-0.5 text-[8px] text-gray-400 leading-none">+</span>
                </div>
                <span className="hidden sm:inline">Last Updated At</span>
                <span className="sm:hidden">Updated</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-3 text-left text-xs sm:text-sm font-medium text-gray-700 min-w-[120px] sm:min-w-[180px] border-r border-b border-gray-200">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-normal">f</span>
                <span className="hidden sm:inline">Company Name</span>
                <span className="sm:hidden">Company</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-3 text-left text-xs sm:text-sm font-medium text-gray-700 min-w-[150px] sm:min-w-[200px] border-r border-b border-gray-200">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-normal">f</span>
                <span className="hidden sm:inline">Company Website</span>
                <span className="sm:hidden">Website</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-3 text-left text-xs sm:text-sm font-medium text-gray-700 min-w-[150px] sm:min-w-[200px] border-r border-b border-gray-200">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-normal">f</span>
                <span className="hidden sm:inline">LinkedIn Job URL</span>
                <span className="sm:hidden">LinkedIn</span>
              </div>
            </th>
            <th className="px-2 sm:px-4 py-3 text-left text-xs sm:text-sm font-medium text-gray-700 min-w-[120px] sm:min-w-[180px] border-b border-gray-200">
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="hidden sm:inline">Email Waterfall</span>
                <span className="sm:hidden">Email</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-2 sm:px-4 py-3 text-xs sm:text-sm text-gray-600 font-medium border-r border-b border-gray-200">
                {index + 1}
              </td>
              <td className="px-2 sm:px-4 py-3 border-r border-b border-gray-200">
                <div className="inline-flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-full bg-gray-100">
                  {row.importedData.type === 'person' ? (
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="7" cy="6" r="2.5" />
                      <path d="M7 12a4 4 0 00-4 4h8a4 4 0 00-4-4z" />
                      <circle cx="15" cy="6" r="2.5" />
                      <path d="M15 12a4 4 0 00-4 4h8a4 4 0 00-4-4z" />
                    </svg>
                  ) : (
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  )}
                  <span className="text-xs sm:text-sm text-gray-700 truncate max-w-[120px] sm:max-w-none">
                    {row.importedData.name}
                  </span>
                  <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-400 ml-auto flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </td>
              <td className="px-2 sm:px-4 py-3 text-xs sm:text-sm text-gray-600 border-r border-b border-gray-200">
                {row.lastUpdated || <span className="text-gray-300">—</span>}
              </td>
              <td className="px-2 sm:px-4 py-3 border-r border-b border-gray-200">
                {row.companyName ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center flex-shrink-0">
                      {getCompanyLogo(row.companyName) || (
                        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded flex items-center justify-center text-white text-[10px] sm:text-xs font-semibold bg-gray-500">
                          {row.companyName.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span className="text-xs sm:text-sm text-gray-700 truncate max-w-[100px] sm:max-w-none">
                      {row.companyName}
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-300">—</span>
                )}
              </td>
              <td className="px-2 sm:px-4 py-3 border-r border-b border-gray-200">
                {row.companyWebsite ? (
                  <div className="flex items-center gap-2">
                    <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="8" height="8" rx="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h4v4M13 3l-6 6" />
                    </svg>
                    <a href={row.companyWebsite} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-blue-600 hover:underline truncate max-w-[120px] sm:max-w-[200px]">
                      {row.companyWebsite}
                    </a>
                  </div>
                ) : (
                  <span className="text-gray-300">—</span>
                )}
              </td>
              <td className="px-2 sm:px-4 py-3 border-r border-b border-gray-200">
                {row.linkedInUrl ? (
                  <div className="flex items-center gap-2">
                    <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="8" height="8" rx="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h4v4M13 3l-6 6" />
                    </svg>
                    <a href={row.linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-blue-600 hover:underline truncate max-w-[120px] sm:max-w-[200px]">
                      {row.linkedInUrl.length > 25 ? row.linkedInUrl.substring(0, 25) + '...' : row.linkedInUrl}
                    </a>
                  </div>
                ) : (
                  <span className="text-gray-300">—</span>
                )}
              </td>
              <td className="px-2 sm:px-4 py-3 border-b border-gray-200">
                {row.emailWaterfall.text ? (
                  <div className="flex items-center gap-2">
                    {row.emailWaterfall.status === 'found' ? (
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-lg flex items-center justify-center shadow-sm flex-shrink-0" style={{
                            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                          }}>
                            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-gray-700 hidden sm:inline">Email Found</span>
                        <span className="text-xs sm:text-sm font-medium text-gray-700 sm:hidden">Found</span>
                      </div>
                    ) : (
                      <span className="text-xs sm:text-sm font-medium text-orange-600">
                        {row.emailWaterfall.text}
                      </span>
                    )}
                    <span className="text-gray-400 text-xs ml-auto hidden sm:inline">→</span>
                  </div>
                ) : (
                  <span className="text-gray-300">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataGrid;
