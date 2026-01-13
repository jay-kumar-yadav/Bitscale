const WarningBanner = () => {
  return (
    <div className="bg-red-600 text-white px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
      <span className="text-sm font-medium text-center sm:text-left">
        Payment failed. 450,000 credits will permanently expire in 30 days
      </span>
      <span className="w-5 h-5 rounded-full border-2 border-white text-white flex items-center justify-center text-xs font-bold bg-transparent">
        i
      </span>
      <button className="px-3 sm:px-4 py-1 bg-white text-black text-sm font-medium rounded hover:bg-gray-100 whitespace-nowrap">
        Pay Now
      </button>
    </div>
  );
};

export default WarningBanner;
