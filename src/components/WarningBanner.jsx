const WarningBanner = () => {
  return (
    <div className="bg-red-600 text-white px-3 sm:px-4 md:px-6 py-2 sm:py-3 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 md:gap-4">
      <span className="text-xs sm:text-sm md:text-base font-medium text-center sm:text-left">
        <span className="block sm:inline">Payment failed.</span> <span className="block sm:inline">450,000 credits will permanently expire in 30 days</span>
      </span>
      <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white text-white flex items-center justify-center text-[10px] sm:text-xs font-bold bg-transparent flex-shrink-0">
        i
      </span>
      <button className="px-2 sm:px-3 md:px-4 py-1 bg-white text-black text-xs sm:text-sm font-medium rounded hover:bg-gray-100 whitespace-nowrap w-full sm:w-auto">
        Pay Now
      </button>
    </div>
  );
};

export default WarningBanner;
