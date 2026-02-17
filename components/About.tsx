
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="h-full flex flex-col md:flex-row bg-white overflow-hidden font-sans">
      {/* Narrative Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-12 lg:p-24 bg-white overflow-y-auto scrollbar-hide">
        <div className="max-w-xl w-full">
          <span className="text-[10px] uppercase tracking-[0.5em] text-[#d4af37] block mb-6 font-serif italic">
            A Legacy of Excellence
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-8 italic font-medium text-black">
            The Art of <br /> Bespoke Couture
          </h1>
          <div className="w-16 h-[1px] bg-[#d4af37] mb-10"></div>
          
          <div className="space-y-6 text-gray-800 font-serif italic text-lg md:text-xl leading-relaxed font-light">
            <p>
              The Entertainment Design Co. is one of the world’s most formidable luxury invitation houses, recognized for its bespoke and superior handcrafted personalized stationery for the most discerning clientele from across the globe.
            </p>
            <p>
              Founded by Kapil and Sandy Khurana, EDC believes in the philosophy of crafting exquisite and desirable works of personalised art.
            </p>
            <p>
              At a time when the concept of couture invitations was a distant thought in India, today every piece of EDC carries an emboss of innovation in design, sophistication, craftsmanship and the finest materials. 
            </p>
            <p>
              15 years on, EDC continues to push the envelope and redefine personalised invitations and stationery, with its impeccable aesthetics and superior execution.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap items-center gap-8 md:gap-12">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-gray-400 mb-1 font-bold">FOUNDERS</p>
              <p className="text-base font-serif italic text-black">Kapil & Sandy Khurana</p>
            </div>
            <div className="hidden md:block w-[1px] h-10 bg-gray-100"></div>
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-gray-400 mb-1 font-bold">ESTABLISHED</p>
              <p className="text-base font-serif italic text-black">Circa 2000</p>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Section */}
      <div className="w-full md:w-1/2 h-[40vh] md:h-full relative overflow-hidden bg-gray-50">
        <img 
          src="https://www.edc.co.in/images/dy-patil-pic(1).jpg" 
          alt="EDC Craftsmanship" 
          className="w-full h-full object-cover transition-transform duration-[8000ms] hover:scale-105"
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/5"></div>
        
        {/* Quote overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
          <div className="max-w-md">
            <p className="text-white text-xl md:text-2xl font-serif italic leading-relaxed mb-4">
              "We believe in the philosophy of crafting exquisite and desirable works of personalised art."
            </p>
            <div className="h-[1px] w-12 bg-[#d4af37]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
