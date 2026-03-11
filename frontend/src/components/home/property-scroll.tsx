import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { Property, PropertyCard } from './property-card';

interface PropertyScrollProps {
  title: string;
  properties: Property[];
}

export function PropertyScroll({ title, properties }: PropertyScrollProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [properties]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // Adjusted scroll amount for better control
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.9;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative mb-14 group/scroll">
      {/* Header - Matches Airbnb's typography and arrow circle */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <h2 className="text-[20px] font-bold text-[#222222] tracking-tight hover:underline cursor-pointer group/title flex items-center">
            {title}
            <ChevronRightIcon size={20} className="ml-1.5 transition-transform group-hover/title:translate-x-1" />
          </h2>
        </div>
        
        {/* Navigation Arrows for Desktop */}
        <div className="hidden md:flex items-center gap-2">
          <button 
            onClick={() => scroll('left')}
            className={`w-8 h-8 flex items-center justify-center rounded-full border border-neutral-300 transition-all ${
              showLeftArrow ? 'hover:bg-neutral-100 hover:border-neutral-900 active:scale-95 opacity-100 shadow-sm' : 'opacity-20 cursor-not-allowed'
            }`}
            disabled={!showLeftArrow}
          >
            <ChevronLeft size={16} className="text-neutral-900" />
          </button>
          <button 
            onClick={() => scroll('right')}
            className={`w-8 h-8 flex items-center justify-center rounded-full border border-neutral-300 transition-all ${
              showRightArrow ? 'hover:bg-neutral-100 hover:border-neutral-900 active:scale-95 opacity-100 shadow-sm' : 'opacity-20 cursor-not-allowed'
            }`}
            disabled={!showRightArrow}
          >
            <ChevronRight size={16} className="text-neutral-900" />
          </button>
        </div>
      </div>

      {/* Scrollable Container - Tightened gaps */}
      <div 
        ref={scrollContainerRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
      >
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}

        {/* See All Card - Refined proportions to match property cards */}
        <div className="min-w-[190px] sm:min-w-[230px] flex items-start justify-center pl-0.5">
           <div className="w-full aspect-square border border-neutral-200 rounded-[12px] flex flex-col items-center justify-center gap-8 cursor-pointer hover:shadow-lg transition-all active:scale-95 group/seeall bg-neutral-50/50">
              <div className="relative w-20 h-20">
                 {/* Stacked Images Effect */}
                 <div className="absolute top-0 right-0 w-12 h-12 rounded-lg overflow-hidden border-2 border-white shadow-md z-1 translate-x-2 -translate-y-2 rotate-6 bg-neutral-200" />
                 <div className="absolute top-0 left-0 w-12 h-12 rounded-lg overflow-hidden border-2 border-white shadow-md z-2 -translate-x-3 translate-y-1 -rotate-12 bg-neutral-300" />
                 <div className="absolute inset-0 m-auto w-12 h-12 rounded-lg overflow-hidden border-2 border-white shadow-xl z-3 bg-neutral-400" />
              </div>
              <span className="text-[14px] font-bold text-neutral-900 group-hover/seeall:underline">See all</span>
           </div>
        </div>
      </div>

      {/* Right Gradient Fade (Desktop only) */}
      {showRightArrow && (
        <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none z-10 hidden md:block opacity-0 group-hover/scroll:opacity-100 transition-opacity duration-300" />
      )}
    </div>
  );
}
