
import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onSelectCategory?: (category: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, onSelectCategory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuView, setMenuView] = useState<'main' | 'collections'>('main');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoUrl = "https://static.wixstatic.com/media/7fa905_ea1b11029d40402d8f0679498cb1d9d3~mv2.jpg";

  const leftMenu = [
    { label: 'Home', value: Page.HOME },
    { label: 'About us', value: Page.ABOUT },
    { label: 'Products', value: Page.PRODUCTS },
    { label: 'Careers', value: Page.CAREERS },
  ];

  const rightMenu = [
    { label: 'Stores', value: Page.STORES },
    { label: 'Make Payment', value: Page.PAYMENTS },
    { label: 'Contact us', value: Page.CONTACT },
    { label: 'FAQ', value: Page.FAQ },
  ];

  const collectionCategories = [
    { label: 'Wedding', value: 'WEDDING', img: 'https://www.edc.co.in/images/kings-of-bhutan-pic3.jpg' },
    { label: 'Dinner', value: 'DINNER', img: 'https://www.edc.co.in/images/sachin-tendulkar-pic(1).jpg' },
    { label: 'Special Occasion', value: 'SPECIAL OCCASION', img: 'https://www.edc.co.in/images/nita-ambani-pic-1.jpg' },
    { label: 'Kids', value: 'KIDS', img: 'https://www.edc.co.in/images/neesa-kids-pic(1).jpg' },
    { label: 'Others', value: 'OTHERS', img: 'https://www.edc.co.in/images/nita-ambani-pic-big.jpg' },
    { label: 'Personalised Stationery', value: 'PERSONALISED STATIONERY', img: 'https://images.unsplash.com/photo-1512418490979-91795d43a99b?auto=format&fit=crop&q=80&w=400' },
    { label: 'E-invite', value: 'E-INVITE', img: 'https://images.unsplash.com/photo-1605656816944-971cd5c1407f?auto=format&fit=crop&q=80&w=400' },
    { label: 'Packaging', value: 'PACKAGING', img: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&q=80&w=400' }
  ];

  const NavItem: React.FC<{ item: { label: string, value: Page } }> = ({ item }) => (
    <button 
      onClick={() => setCurrentPage(item.value)}
      className={`text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-300 relative group ${
        currentPage === item.value ? 'text-black' : 'text-black/40 hover:text-black'
      }`}
    >
      {item.label}
      <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-black transition-transform duration-300 origin-left ${currentPage === item.value ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
    </button>
  );

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    setMenuView('main');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500 bg-white shadow-sm">
      {/* Slimmer Top Utility Bar */}
      <div className="bg-[#1a1a1a] text-white py-1.5 px-8 flex justify-between items-center text-[9px] uppercase tracking-[0.3em] font-medium">
        <div className="flex gap-4 items-center">
          <a href="#" className="opacity-60 hover:opacity-100 transition-opacity" aria-label="Facebook">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z"/>
            </svg>
          </a>
          <a href="#" className="opacity-60 hover:opacity-100 transition-opacity" aria-label="Instagram">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
        
        <div className="hidden md:block opacity-60 font-serif italic tracking-[0.1em]">
          The Art of Invitation
        </div>
        
        <div className="flex gap-4 items-center">
          <button onClick={() => setCurrentPage(Page.STORES)} className="opacity-70 hover:opacity-100 transition-opacity">Studios</button>
        </div>
      </div>

      {/* Slim Main Bar */}
      <div className={`transition-all duration-500 ${scrolled ? 'py-2.5' : 'py-4'}`}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex justify-between lg:grid lg:grid-cols-3 items-center">
          
          <div className="flex items-center">
            <div className="lg:hidden">
              <button onClick={toggleMenu} className="text-black/80 p-2 -ml-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
            <div className="hidden lg:flex items-center space-x-8">
              {leftMenu.map(item => <NavItem key={item.label} item={item} />)}
            </div>
          </div>

          <div className="flex justify-end lg:justify-center">
            <div 
              className={`cursor-pointer transition-all duration-500 transform hover:scale-105 ${scrolled ? 'h-8' : 'h-10 md:h-12'}`}
              onClick={() => {setCurrentPage(Page.HOME); setIsOpen(false)}}
            >
              <img src={logoUrl} alt="EDC Logo" className="h-full object-contain mix-blend-multiply" />
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-end space-x-8">
            {rightMenu.map(item => <NavItem key={item.label} item={item} />)}
          </div>
        </div>
      </div>

      {/* Mobile Drawer remains mostly same but adjusts top offset */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-0 bg-white z-[150] animate-fadeIn overflow-y-auto">
          <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-gray-50">
            {menuView === 'collections' ? (
              <button onClick={() => setMenuView('main')} className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
                Back
              </button>
            ) : (
              <button onClick={toggleMenu} className="text-gray-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            )}
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-black absolute left-1/2 -translate-x-1/2">
              {menuView === 'collections' ? 'Collections' : 'Menu'}
            </h2>
          </div>

          <div className="p-8">
            {menuView === 'main' ? (
              <div className="flex flex-col space-y-5">
                {[...leftMenu, ...rightMenu].map((item) => {
                  if (item.value === Page.PRODUCTS) {
                    return (
                      <React.Fragment key="collections-trigger">
                        <button 
                          onClick={() => setMenuView('collections')} 
                          className="flex items-center justify-between w-full text-left text-xl font-serif text-black border-b border-gray-50 pb-4"
                        >
                          Collections
                          <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
                        </button>
                      </React.Fragment>
                    );
                  }
                  return (
                    <button 
                      key={item.label} 
                      onClick={() => {setCurrentPage(item.value); setIsOpen(false)}} 
                      className="block w-full text-left text-xl font-serif text-black border-b border-gray-50 pb-4"
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="animate-slideUp">
                 <div className="grid grid-cols-2 gap-x-6 gap-y-8">
                    {collectionCategories.map((cat, idx) => (
                      <div 
                        key={idx} 
                        className="flex flex-col items-center cursor-pointer group"
                        onClick={() => {
                          if (onSelectCategory) onSelectCategory(cat.value);
                          setCurrentPage(Page.PRODUCTS);
                          setIsOpen(false);
                        }}
                      >
                        <div className="w-full aspect-square bg-[#f6f5f2] p-3 flex items-center justify-center rounded-sm overflow-hidden mb-2 border border-gray-50">
                           <img src={cat.img} alt={cat.label} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-[11px] font-medium text-black tracking-tight text-center leading-tight">
                          {cat.label}
                        </span>
                      </div>
                    ))}
                 </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
