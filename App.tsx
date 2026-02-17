
import React, { useState, useEffect, useRef } from 'react';
import { Page, Product } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Careers from './components/Careers';
import Stores from './components/Stores';
import Contact from './components/Contact';
import Payments from './components/Payments';
import Footer from './components/Footer';

const FAQPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-6 py-24 animate-fadeIn">
    <h1 className="text-4xl md:text-5xl font-serif italic mb-16 text-center">Frequently Asked Questions</h1>
    <div className="space-y-16">
      {[
        { q: "How do I place an order?", a: "As we specialize in bespoke couture stationery, please visit one of our flagship stores or contact us via our enquiry form to schedule a private consultation." },
        { q: "Do you offer international shipping?", a: "Yes, EDC ships its handcrafted creations to clients across the globe using secure luxury couriers." },
        { q: "What is the turnaround time?", a: "Turnaround times vary by complexity, typically ranging from 4 to 12 weeks for fully bespoke suites." }
      ].map((item, idx) => (
        <div key={idx} className="border-b border-gray-100 pb-12">
          <h3 className="text-lg font-bold mb-6 uppercase tracking-widest text-[#1a1a1a]">{item.q}</h3>
          <p className="text-gray-500 font-serif italic leading-relaxed text-xl">{item.a}</p>
        </div>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleCollectionClick = (category: string) => {
    setActiveCategoryFilter(category);
    setCurrentPage(Page.PRODUCTS);
  };

  const scrollCollections = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const collectionCategories = [
    { label: 'Wedding', value: 'WEDDING', img: 'https://www.edc.co.in/images/kings-of-bhutan-pic3.jpg' },
    { label: 'Dinner', value: 'DINNER', img: 'https://www.edc.co.in/images/sachin-tendulkar-pic(1).jpg' },
    { label: 'Special Occasion', value: 'SPECIAL OCCASION', img: 'https://www.edc.co.in/images/nita-ambani-pic-1.jpg' },
    { label: 'Kids', value: 'KIDS', img: 'https://www.edc.co.in/images/neesa-kids-pic(1).jpg' },
    { label: 'Others', value: 'OTHERS', img: 'https://www.edc.co.in/images/nita-ambani-pic-big.jpg' },
    { label: 'Personalised Stationery', value: 'PERSONALISED STATIONERY', img: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=800' },
    { label: 'E-invite', value: 'E-INVITE', img: 'https://images.unsplash.com/photo-1605656816944-971cd5c1407f?auto=format&fit=crop&q=80&w=800' },
    { label: 'Packaging', value: 'PACKAGING', img: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=800' }
  ];

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            <Hero onExplore={() => document.getElementById('collection-selection')?.scrollIntoView({ behavior: 'smooth' })} />
            
            <section id="collection-selection" className="py-24 bg-white border-t border-gray-50 overflow-hidden">
              <div className="max-w-[1600px] mx-auto px-8 relative">
                <div className="text-center mb-16">
                   <h2 className="text-[10px] uppercase tracking-[0.6em] text-gray-400 font-bold mb-4">The Selection</h2>
                   <h3 className="text-4xl md:text-5xl font-serif italic text-black">Our Collection</h3>
                </div>
                
                {/* Horizontal Scroll Area */}
                <div className="relative group/scroll">
                  {/* Left Arrow */}
                  <button 
                    onClick={() => scrollCollections('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm border border-gray-100 rounded-full flex items-center justify-center opacity-0 group-hover/scroll:opacity-100 group-hover/scroll:translate-x-0 transition-all duration-300 shadow-sm hover:bg-white"
                    aria-label="Scroll Left"
                  >
                    <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
                  </button>

                  <div 
                    ref={scrollContainerRef}
                    className="flex overflow-x-auto scrollbar-hide gap-8 pb-10 snap-x snap-mandatory"
                  >
                    {collectionCategories.map((cat, idx) => (
                      <div 
                        key={idx}
                        onClick={() => handleCollectionClick(cat.value)}
                        className="flex-shrink-0 w-[280px] md:w-[320px] lg:w-[380px] snap-start group cursor-pointer flex flex-col animate-fadeIn"
                      >
                        <div className="aspect-[3/4] bg-[#f6f5f2] p-6 md:p-8 flex items-center justify-center overflow-hidden relative rounded-sm">
                           <div className="w-full h-full bg-white shadow-sm border border-gray-100 p-4 transition-transform duration-700 group-hover:scale-[1.03] flex items-center justify-center overflow-hidden">
                              <img src={cat.img} alt={cat.label} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                           </div>
                           <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
                        </div>
                        <div className="mt-6 flex justify-between items-center px-2">
                          <h4 className="text-[13px] uppercase tracking-[0.2em] font-bold text-black">{cat.label}</h4>
                          <span className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 transition-transform duration-500 font-bold text-[#84817c]">View Collection</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Arrow */}
                  <button 
                    onClick={() => scrollCollections('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm border border-gray-100 rounded-full flex items-center justify-center opacity-0 group-hover/scroll:opacity-100 group-hover/scroll:translate-x-0 transition-all duration-300 shadow-sm hover:bg-white"
                    aria-label="Scroll Right"
                  >
                    <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
                  </button>
                </div>
              </div>
            </section>
          </>
        );
      case Page.PRODUCTS:
        return <ProductGrid initialCategory={activeCategoryFilter || undefined} />;
      case Page.ABOUT:
        return <About />;
      case Page.CAREERS:
        return <Careers />;
      case Page.STORES:
        return <Stores />;
      case Page.CONTACT:
        return <Contact onBack={() => setCurrentPage(Page.HOME)} />;
      case Page.PAYMENTS:
        return <Payments />;
      case Page.FAQ:
        return <FAQPage />;
      default:
        return <ProductGrid />;
    }
  };

  const isFixedLayout = 
    currentPage === Page.STORES || 
    currentPage === Page.CONTACT || 
    currentPage === Page.ABOUT;

  const navbarHeight = '90px'; 

  return (
    <div className={`min-h-screen w-full flex flex-col selection:bg-black selection:text-white bg-white ${isFixedLayout ? 'overflow-hidden' : ''}`}>
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={(p) => {
          if (p !== Page.PRODUCTS) setActiveCategoryFilter(null);
          setCurrentPage(p);
        }}
        onSelectCategory={setActiveCategoryFilter}
      />
      
      <div 
        ref={containerRef}
        className={`flex-grow transition-all duration-700`}
        style={isFixedLayout 
          ? { height: `calc(100vh - ${navbarHeight})`, overflow: 'hidden', paddingTop: navbarHeight } 
          : { paddingTop: navbarHeight }
        }
      >
        <main className={isFixedLayout ? 'h-full' : 'min-h-screen'}>
          {renderPage()}
        </main>
      </div>

      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;
