
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { PRODUCTS } from '../constants.tsx';
import { Product } from '../types';

interface ProductGridProps {
  initialCategory?: string;
}

const ProductGrid: React.FC<ProductGridProps> = ({ initialCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'WEDDING');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  
  const allCategories = [
    { label: 'Wedding', value: 'WEDDING' },
    { label: 'Dinner', value: 'DINNER' },
    { label: 'Special Occasion', value: 'SPECIAL OCCASION' },
    { label: 'Kids', value: 'KIDS' },
    { label: 'Others', value: 'OTHERS' },
    { label: 'Personalised Stationery', value: 'PERSONALISED STATIONERY' },
    { label: 'E-invite', value: 'E-INVITE' },
    { label: 'Packaging', value: 'PACKAGING' }
  ];

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => p.category.toUpperCase() === selectedCategory.toUpperCase());
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedProduct) document.body.classList.add('modal-open');
    else document.body.classList.remove('modal-open');
  }, [selectedProduct]);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const { scrollLeft, clientWidth } = categoryScrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 150 : scrollLeft + 150;
      categoryScrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-white flex flex-col min-h-screen border-t border-gray-50">
      {/* Category Tabs with Navigation Arrows */}
      <div className="relative bg-[#fafafa] border-b border-gray-100 flex items-center group/nav">
        {/* Left Arrow - Mobile Only */}
        <button 
          onClick={() => scrollCategories('left')}
          className="lg:hidden absolute left-0 z-10 h-full px-2 bg-gradient-to-r from-[#fafafa] via-[#fafafa] to-transparent text-gray-400 active:text-black transition-colors"
          aria-label="Scroll Categories Left"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div 
          ref={categoryScrollRef}
          className="flex flex-nowrap justify-start lg:justify-center items-center space-x-10 py-10 overflow-x-auto scrollbar-hide px-10 lg:px-8 w-full"
        >
          {allCategories.map(cat => (
            <button 
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`text-[11px] font-bold tracking-[0.25em] transition-all relative pb-2 uppercase whitespace-nowrap flex-shrink-0 ${
                selectedCategory === cat.value ? 'text-black border-b-2 border-black' : 'text-black/30 hover:text-black'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Right Arrow - Mobile Only */}
        <button 
          onClick={() => scrollCategories('right')}
          className="lg:hidden absolute right-0 z-10 h-full px-2 bg-gradient-to-l from-[#fafafa] via-[#fafafa] to-transparent text-gray-400 active:text-black transition-colors"
          aria-label="Scroll Categories Right"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <main className="p-8 md:p-12 lg:px-20 py-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-serif italic text-black">
              {allCategories.find(c => c.value === selectedCategory)?.label} Collection
            </h2>
            <p className="text-gray-400 text-xs uppercase tracking-widest mt-2">Bespoke Couture Stationery</p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
              {filteredProducts.map((product, idx) => (
                <div 
                  key={product.id} 
                  className="relative flex flex-col group cursor-pointer animate-slideUp"
                  onClick={() => setSelectedProduct(product)}
                >
                  {/* Framed Image Container */}
                  <div className="relative bg-[#f6f5f2] rounded-sm aspect-square flex items-center justify-center overflow-hidden transition-all duration-700">
                    
                    {/* Status Tags */}
                    <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
                      {idx % 3 === 0 && (
                        <span className="bg-[#c2f6c8] text-black text-[9px] uppercase tracking-widest px-3 py-1.5 font-bold rounded-sm shadow-sm">
                          NEW SEASON
                        </span>
                      )}
                      <span className="bg-[#1a1a1a] text-white text-[9px] uppercase tracking-widest px-3 py-1.5 font-bold rounded-sm shadow-sm">
                        BESTSELLER
                      </span>
                    </div>

                    {/* Enquiry Icon Overlay */}
                    <div className="absolute bottom-6 right-6 z-10 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <svg className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </div>
                    
                    {/* The Matting & Image */}
                    <div className="w-[82%] h-[82%] bg-white p-6 shadow-2xl border border-gray-100 flex items-center justify-center">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="max-w-[90%] max-h-[90%] object-contain transition-transform duration-1000 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Info Text */}
                  <div className="mt-10 text-left">
                    <h3 className="text-[18px] font-serif font-medium text-[#1a1a1a] mb-2 tracking-wide group-hover:text-[#84817c] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[12px] font-sans text-gray-400 uppercase tracking-[0.3em] font-medium">
                      EDC COUTURE • {product.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-40 text-center animate-fadeIn">
              <p className="text-gray-300 font-serif italic text-2xl">Collection arriving soon...</p>
            </div>
          )}
        </div>
      </main>

      {/* DETAIL VIEW MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="bg-white w-full max-w-6xl h-auto md:h-[650px] flex flex-col md:flex-row shadow-2xl animate-reveal overflow-hidden rounded-sm">
            <div className="w-full md:w-[60%] h-80 md:h-full bg-[#f6f5f2] p-10 md:p-20 flex items-center justify-center">
               <div className="w-full h-full bg-white shadow-2xl p-10 flex items-center justify-center border border-gray-50">
                  <img src={selectedProduct.image} className="max-w-full max-h-full object-contain" alt={selectedProduct.name} />
               </div>
            </div>
            <div className="w-full md:w-[40%] p-12 md:p-20 flex flex-col justify-center relative bg-white">
               <button onClick={() => setSelectedProduct(null)} className="absolute top-10 right-10 text-gray-300 hover:text-black transition-all">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              
              <div className="mb-12">
                <span className="text-[10px] uppercase tracking-[0.5em] text-[#84817c] mb-6 block font-bold">Catalogue Item No. {selectedProduct.id.slice(-4)}</span>
                <h2 className="text-4xl md:text-5xl font-serif italic text-[#1a1a1a] mb-8 leading-tight">{selectedProduct.name}</h2>
                <div className="w-12 h-[1px] bg-black/10 mb-8"></div>
                <p className="text-gray-500 font-light text-lg leading-relaxed font-sans opacity-90">{selectedProduct.description}</p>
              </div>
              
              <div className="space-y-4">
                <button 
                  onClick={() => window.location.href=`mailto:info@edc.co.in?subject=Enquiry: ${selectedProduct.name}`}
                  className="w-full py-5 bg-black text-white text-[11px] uppercase tracking-[0.4em] font-bold transition-all hover:bg-[#1a1a1a] hover:shadow-xl active:scale-[0.98]"
                >
                  Consult an Artist
                </button>
                <p className="text-center text-[9px] text-gray-300 uppercase tracking-widest font-bold">Handcrafted In India • Delivered Globally</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
