
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { STORES } from '../constants.tsx';
import L from 'leaflet';

const Stores: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);

  const filteredStores = useMemo(() => {
    return STORES.filter(s => 
      s.city.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.address.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  useEffect(() => {
    if (mapRef.current && !leafletMap.current) {
      // Initialize map with performance-friendly settings
      leafletMap.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false,
        fadeAnimation: true,
        markerZoomAnimation: true,
        inertia: true
      }).setView([20, 0], 2);

      // Fast, lightweight minimalist tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        updateWhenIdle: true,
        keepBuffer: 2
      }).addTo(leafletMap.current);

      markersRef.current = L.layerGroup().addTo(leafletMap.current);

      // Add custom zoom controls to match screenshot position
      L.control.zoom({
        position: 'topright'
      }).addTo(leafletMap.current);
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  // Sync markers with filtered stores
  useEffect(() => {
    if (!leafletMap.current || !markersRef.current) return;

    markersRef.current.clearLayers();

    filteredStores.forEach(store => {
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="width: 10px; height: 10px; background: black; border-radius: 50%; border: 1.5px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.2);"></div>`,
        iconSize: [10, 10],
        iconAnchor: [5, 5]
      });

      L.marker(store.coordinates, { icon: customIcon })
        .addTo(markersRef.current!)
        .bindTooltip(
          `<div class="text-[11px] font-serif italic text-white">${store.city}</div>`,
          {
            className: 'leaflet-tooltip-edc',
            direction: 'top',
            offset: [0, -8],
            opacity: 1
          }
        );
    });

    if (searchQuery && filteredStores.length > 0) {
      const bounds = L.latLngBounds(filteredStores.map(s => s.coordinates));
      leafletMap.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    }
  }, [filteredStores, searchQuery]);

  const handleFocusStore = (coords: [number, number]) => {
    leafletMap.current?.setView(coords, 13, { animate: true });
  };

  return (
    <div className="flex h-full w-full bg-white font-sans overflow-hidden">
      {/* Left Section: Map Area */}
      <div className="relative flex-grow bg-[#e5e5e5]">
        <div ref={mapRef} className="absolute inset-0 z-0 w-full h-full" />
      </div>

      {/* Right Section: Boutique Locator Sidebar */}
      <div className="w-[400px] lg:w-[480px] h-full flex flex-col border-l border-gray-100 bg-white">
        
        {/* Header Section */}
        <div className="p-10 lg:p-12 pb-8">
          <h2 className="text-[22px] tracking-[0.1em] text-black font-serif uppercase mb-10">
            Boutique Locator
          </h2>
          
          <div className="space-y-6">
            <div className="relative group">
              <label className="text-[10px] uppercase tracking-[0.05em] text-gray-400 mb-3 block font-bold">
                ENTER A LOCATION
              </label>
              <div className="flex items-center border-b border-gray-200 group-focus-within:border-black transition-colors pb-3">
                <svg className="w-4 h-4 text-gray-300 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Address, city, zip code..."
                  className="w-full bg-transparent outline-none text-[15px] placeholder:text-gray-200 font-serif italic text-black"
                />
              </div>
            </div>
            
            <button className="w-full py-4 bg-black text-white text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-black/90 transition-all active:scale-[0.98]">
              SEARCH
            </button>
          </div>
        </div>

        {/* Store Results Section */}
        <div className="flex-grow overflow-y-auto scrollbar-hide px-10 lg:px-12 pb-24">
          <div className="divide-y divide-gray-50">
            {filteredStores.map((store) => (
              <div 
                key={store.id} 
                className="py-10 group cursor-pointer"
                onClick={() => handleFocusStore(store.coordinates)}
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-[17px] tracking-[0.05em] uppercase text-black font-serif">
                    EDC {store.city}
                  </h3>
                  <div className="text-gray-300 group-hover:text-black transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </div>
                
                <div className="space-y-4 font-serif italic text-gray-500 text-[14px]">
                  <div className="flex gap-4 items-start">
                    <svg className="w-3.5 h-3.5 flex-shrink-0 text-gray-300 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <p className="leading-relaxed">{store.address}</p>
                  </div>
                  
                  <div className="flex gap-4 items-center">
                    <svg className="w-3.5 h-3.5 flex-shrink-0 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <p className="underline decoration-gray-100 underline-offset-4 cursor-pointer hover:decoration-black transition-colors italic">
                      {store.phone}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button className="text-[10px] uppercase tracking-[0.15em] font-bold text-black border-b border-black/20 pb-1 hover:border-black transition-all">
                    VIEW STUDIO DETAILS
                  </button>
                </div>
              </div>
            ))}
            
            {filteredStores.length === 0 && (
              <div className="py-20 text-center">
                <p className="font-serif italic text-gray-400 text-sm">No locations found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stores;
