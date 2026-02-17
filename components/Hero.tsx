
import React, { useState, useEffect } from 'react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "https://static.wixstatic.com/media/7fa905_cfeaae82df0346eeaee264d67c65742a~mv2.jpg",
    "https://static.wixstatic.com/media/7fa905_ac8d87c6615c4ed0a14d2cc09a8c2166~mv2.jpg",
    "https://static.wixstatic.com/media/7fa905_558e9e0d5ce248ca9b63750baaa49968~mv2.jpg",
    "https://static.wixstatic.com/media/7fa905_42af76ac1f1b4fceb0c6b535d9f2dbbe~mv2.jpg"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="flex flex-col w-full bg-white">
      {/* SPLIT HERO SECTION - 67/33 RATIO */}
      <section className="flex flex-col lg:flex-row w-full min-h-[85vh]">
        {/* Left Visual Area: Image Slider */}
        {/* Added h-[50vh] md:h-auto to ensure visibility on mobile since children are absolute */}
        <div className="w-full lg:w-[67%] h-[50vh] lg:h-auto relative overflow-hidden bg-[#f4f4f4] group">
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img 
                src={img} 
                className="w-full h-full object-cover grayscale opacity-90 transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-100"
                alt={`EDC Haute Couture Craftsmanship ${index + 1}`}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent z-20"></div>
          
          {/* Slider Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? 'bg-white w-6' : 'bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Message Area */}
        <div className="w-full lg:w-[33%] flex flex-col justify-center items-start p-12 lg:p-24 bg-white animate-reveal z-30">
          <span className="text-[10px] uppercase tracking-[0.6em] text-gray-400 font-bold mb-6">Established 2000</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-[#1a1a1a] leading-[1.1] mb-10">
            Couture in every <br /> invitation
          </h1>
          <p className="text-[#666] text-base md:text-lg font-light mb-14 leading-relaxed font-serif italic max-w-sm">
            Discover the pinnacle of luxury craftsmanship where ancient traditions meet modern elegance to celebrate your most precious milestones.
          </p>
          <button 
            onClick={onExplore}
            className="px-12 py-4 bg-black text-white text-[11px] font-bold hover:bg-[#1a1a1a] hover:shadow-2xl transition-all duration-500 rounded-sm tracking-[0.3em] uppercase"
          >
            Explore Collections
          </button>
        </div>
      </section>

      {/* PHILOSOPHY STATEMENT */}
      <section className="py-32 md:py-48 px-8 text-center max-w-6xl mx-auto animate-fadeIn">
        <h2 className="text-3xl md:text-5xl lg:text-[62px] font-serif italic text-[#1a1a1a] leading-[1.2] font-light tracking-tight">
          Crafting exquisite and desirable works <br className="hidden lg:block" />
          of <span className="border-b-[1px] border-black/20 pb-2 not-italic font-sans font-bold uppercase tracking-widest text-lg md:text-2xl align-middle mx-4">personalised art</span> for the most <br className="hidden lg:block" />
          discerning global clientele.
        </h2>
      </section>
    </div>
  );
};

export default Hero;
