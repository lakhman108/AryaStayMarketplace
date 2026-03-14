import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { Property, PropertyCard, PropertySkeleton } from './property-card';

interface PropertyScrollProps {
  title: string;
  properties: Property[];
  isLoading?: boolean;
}

export function PropertyScroll({ title, properties, isLoading }: PropertyScrollProps) {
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
  }, [properties, isLoading]);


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
    <div className="relative mb-12 group/scroll">
      {/* Header - Matches Airbnb's typography and arrow circle */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-[22px] font-semibold text-[#222222] tracking-tight hover:underline cursor-pointer group/title flex items-center">
            {title}
            <ChevronRightIcon size={18} className="ml-1.5 transition-transform group-hover/title:translate-x-1" />
          </h2>
        </div>

        {/* Navigation Arrows for Desktop */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className={`w-7 h-7 flex items-center justify-center rounded-full bg-[#F2F2F2] transition-all ${showLeftArrow ? 'hover:bg-[#EBEBEB] opacity-100 active:scale-95' : 'opacity-20 cursor-not-allowed'
              }`}
            disabled={!showLeftArrow}
          >
            <ChevronLeft size={16} className="text-[#222222]" />
          </button>
          <button
            onClick={() => scroll('right')}
            className={`w-7 h-7 flex items-center justify-center rounded-full bg-[#F2F2F2] transition-all ${showRightArrow ? 'hover:bg-[#EBEBEB] opacity-100 active:scale-95' : 'opacity-20 cursor-not-allowed'
              }`}
            disabled={!showRightArrow}
          >
            <ChevronRight size={16} className="text-[#222222]" />
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        onScroll={checkScroll}
        className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth pb-4 snap-x snap-mandatory"
      >
        {isLoading ? (
          // Render Skeletons matching the card count
          ['skel-1', 'skel-2', 'skel-3', 'skel-4', 'skel-5', 'skel-6', 'skel-7', 'skel-8'].map((skelId) => (
            <PropertySkeleton key={skelId} />
          ))
        ) : (
          <>
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}

            {/* See All Card - Refined proportions to match property cards */}
            <div className="shrink-0 snap-start
              w-[calc(50%-6px)] 
              min-[744px]:w-[calc(33.333%-8px)] 
              min-[950px]:w-[calc(25%-9px)] 
              min-[1128px]:w-[calc(20%-9.6px)] 
              min-[1440px]:w-[calc(16.666%-10px)] 
              min-[1640px]:w-[calc(14.285%-10.3px)]">
              <div className="w-full aspect-[250/238] border border-neutral-200 rounded-[12px] flex flex-col items-center justify-center gap-8 cursor-pointer transition-all active:scale-95 group/seeall hover:bg-neutral-50/70">
                <div className="relative w-20 h-20">
                  {/* Stacked Images Effect */}
                  <div className="absolute top-0 right-0 w-12 h-12 rounded-lg overflow-hidden border-2 border-white shadow-md z-1 translate-x-2 -translate-y-2 rotate-6 bg-neutral-200" />
                  <div className="absolute top-0 left-0 w-12 h-12 rounded-lg overflow-hidden border-2 border-white shadow-md z-2 -translate-x-3 translate-y-1 -rotate-12 bg-neutral-300" />
                  <div className="absolute inset-0 m-auto w-12 h-12 rounded-lg overflow-hidden border-2 border-white shadow-xl z-3 bg-neutral-400" />
                </div>
                <span className="text-[14px] font-bold text-neutral-900 group-hover/seeall:underline">See all</span>
              </div>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
