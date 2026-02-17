
import React from 'react';

const Careers: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-11rem)] flex items-center justify-center bg-white py-12 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <span className="text-[10px] uppercase tracking-[0.5em] text-[#d4af37] block mb-8 font-serif italic">
          Join the Studio
        </span>
        
        <h1 className="text-4xl md:text-6xl font-serif italic mb-12 leading-tight">Work with us</h1>
        
        <div className="w-16 h-[1px] bg-[#d4af37] mx-auto mb-12"></div>
        
        <div className="space-y-8 text-gray-700 font-serif italic text-lg md:text-2xl leading-relaxed font-light max-w-3xl mx-auto">
          <p>
            We are always interested in meeting talented people. EDC is the destination for design connoisseurs, the discerning and perfectionists.
          </p>
          <p>
            Our team is driven by innovation and passion. EDC consists of an eclectic mix of Graphic Designers, Client Servicing, Copy writers, Store Managers and Artists.
          </p>
          <p className="text-black font-medium">
            If you are any of the above or have an interesting story to tell us about why you are the right person for us, please share your journey with us.
          </p>
        </div>

        <div className="mt-20">
          <a 
            href="mailto:joinourteam@edc.co.in"
            className="inline-block px-12 md:px-20 py-5 bg-black text-white text-[10px] uppercase tracking-[0.4em] hover:bg-[#d4af37] transition-all"
          >
            Send your story to joinourteam@edc.co.in
          </a>
        </div>

        <p className="mt-12 text-[9px] uppercase tracking-[0.3em] text-gray-400">
          New Delhi • Mumbai • Dubai • Global
        </p>
      </div>
    </div>
  );
};

export default Careers;
