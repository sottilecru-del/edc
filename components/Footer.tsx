
import React from 'react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  compact?: boolean; 
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const logoUrl = "https://static.wixstatic.com/media/7fa905_ea1b11029d40402d8f0679498cb1d9d3~mv2.jpg";

  const legalLinks = [
    "Terms & Conditions",
    "Disclaimer",
    "Privacy Policy",
    "Shipping Policy",
    "Return Policy",
    "Cancellation Policy"
  ];

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-12 px-8 flex flex-col items-center">
      {/* Small Centered Logo */}
      <div 
        className="mb-10 cursor-pointer transition-opacity hover:opacity-70 duration-500"
        onClick={() => setCurrentPage(Page.HOME)}
      >
        <img 
          src={logoUrl} 
          alt="EDC Logo" 
          className="h-10 md:h-12 object-contain mix-blend-multiply opacity-80"
        />
      </div>

      {/* Legal Links Bar */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-8 w-full max-w-4xl">
        {legalLinks.map((link) => (
          <button 
            key={link}
            className="text-[9px] uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors font-semibold"
          >
            {link}
          </button>
        ))}
      </div>

      {/* Copyright Notice */}
      <div className="text-center">
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-medium leading-relaxed">
          Copyright © 2014 Entertainment Design Co. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
