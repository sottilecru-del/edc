
import React from 'react';

const Payments: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif mb-6">Payment Options</h1>
        <p className="text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
          For commissioned orders and design deposits, please use the following secure channels. We accept wire transfers, checks, and major credit cards.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="p-10 bg-white border border-gray-100 text-center">
          <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <h3 className="text-xl font-serif mb-4">Bank Transfer</h3>
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-6">Account Details</p>
          <div className="space-y-4 text-sm font-light text-gray-600">
            <p><span className="text-black font-medium">Bank:</span> HDFC Bank Ltd</p>
            <p><span className="text-black font-medium">A/C Name:</span> The Entertainment Design Co.</p>
            <p><span className="text-black font-medium">A/C No:</span> 00032320002143</p>
            <p><span className="text-black font-medium">IFSC:</span> HDFC0000003</p>
          </div>
        </div>

        <div className="p-10 bg-white border border-gray-100 text-center">
          <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6 text-[#d4af37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-serif mb-4">Digital Payments</h3>
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-6">Scan to Pay</p>
          <div className="flex flex-col items-center">
             <div className="w-32 h-32 bg-gray-100 mb-4 flex items-center justify-center text-gray-300 text-[10px] uppercase tracking-tighter">
                QR Code Placeholder
             </div>
             <p className="text-sm font-light text-gray-600">UPI ID: edc@okaxis</p>
             <p className="mt-4 text-[10px] text-gray-400 italic">Please share transaction screenshot with your design consultant.</p>
          </div>
        </div>
      </div>

      <div className="mt-20 p-8 border-l-4 border-black bg-gray-50">
        <h4 className="text-sm font-medium uppercase tracking-widest mb-2">Note on Commissions</h4>
        <p className="text-sm text-gray-500 font-light leading-relaxed">
          Standard design commissions require a 50% non-refundable deposit to commence artwork. 
          Final delivery is scheduled upon receipt of balance payment. For international wire transfers, 
          please contact our accounts team for SWIFT details.
        </p>
      </div>
    </div>
  );
};

export default Payments;
