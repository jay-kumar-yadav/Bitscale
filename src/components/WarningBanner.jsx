import { useState } from 'react';

const WarningBanner = () => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="bg-red-600 text-white px-3 sm:px-4 md:px-6 py-2 sm:py-3 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 md:gap-4 relative animate-fade-in">
      <span className="text-xs sm:text-sm md:text-base font-medium text-center sm:text-left">
        <span className="block sm:inline">Payment failed.</span> <span className="block sm:inline">450,000 credits will permanently expire in 30 days</span>
      </span>
      <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white text-white flex items-center justify-center text-[10px] sm:text-xs font-bold bg-transparent flex-shrink-0 cursor-help" title="Payment processing failed. Please update your payment method.">
        i
      </span>
      <button className="px-2 sm:px-3 md:px-4 py-1 bg-white text-black text-xs sm:text-sm font-medium rounded hover:bg-gray-100 transition-colors whitespace-nowrap w-full sm:w-auto">
        Pay Now
      </button>
      <button
        onClick={() => setIsDismissed(true)}
        className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1 hover:bg-white/20 rounded transition-colors"
        aria-label="Dismiss"
        title="Dismiss notification"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default WarningBanner;
