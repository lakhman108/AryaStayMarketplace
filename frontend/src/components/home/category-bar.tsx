'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Home,
  Waves,
  Mountain,
  Tent,
  Palmtree,
  Castle,
  Sun,
  Snowflake,
  Cigarette,
  TreePine,
  Wind,
  Flame,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

const categories = [
  { id: 'homes', icon: Home, label: 'Rooms' },
  { id: 'beach', icon: Waves, label: 'Beachfront' },
  { id: 'mountains', icon: Mountain, label: 'Amazing views' },
  { id: 'cabins', icon: Tent, label: 'Cabins' },
  { id: 'island', icon: Palmtree, label: 'Islands' },
  { id: 'heritage', icon: Castle, label: 'National parks' },
  { id: 'tropical', icon: Sun, label: 'Tropical' },
  { id: 'arctic', icon: Snowflake, label: 'Arctic' },
  { id: 'caves', icon: Cigarette, label: 'Caves' },
  { id: 'forest', icon: TreePine, label: 'Parks' },
  { id: 'wind', icon: Wind, label: 'Windmills' },
  { id: 'luxe', icon: Flame, label: 'Luxe' },
  { id: 'lake', icon: Waves, label: 'Lakefront' },
  { id: 'design', icon: Home, label: 'Design' },
  { id: 'omg', icon: Mountain, label: 'OMG!' },
];

interface CategoryBarProps {
  isExpanded: boolean;
}

export function CategoryBar({ isExpanded }: CategoryBarProps) {
  const [activeCategory, setActiveCategory] = useState('homes');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, []);

  const scrollByAmount = (amount: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <div className={`fixed left-0 right-0 z-50 bg-white transition-all duration-300 ease-in-out ${isExpanded ? 'top-[175px]' : 'top-20 shadow-[0_4px_12px_rgba(0,0,0,0.05)]'} ${
      isExpanded ? 'h-[98px]' : 'h-[78px]'
    } flex items-center`}>
      <div className="max-w-[2520px] mx-auto xl:px-20 md:px-10 sm:px-2 px-4 w-full flex items-center" style={{ height: '78px' }}>
        
        {/* Categories container */}
        <div className="flex-grow overflow-hidden relative" style={{ height: '100%' }}>
          
          {/* Gradients to fade edges */}
          {showLeftArrow && (
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          )}
          {showRightArrow && (
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          )}

          {/* Left Arrow Button */}
          {showLeftArrow && (
            <button 
              onClick={() => scrollByAmount(-500)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-neutral-300 rounded-full p-1.5 shadow-sm hover:shadow-md hover:scale-105 transition flex items-center justify-center"
            >
              <ChevronLeft size={16} className="text-neutral-800" />
            </button>
          )}

          {/* Right Arrow Button */}
          {showRightArrow && (
            <button 
              onClick={() => scrollByAmount(500)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white border border-neutral-300 rounded-full p-1.5 shadow-sm hover:shadow-md hover:scale-105 transition flex items-center justify-center"
            >
              <ChevronRight size={16} className="text-neutral-800" />
            </button>
          )}

          {/* Scrolling specific categories */}
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex flex-row items-center gap-8 overflow-x-auto no-scrollbar scroll-smooth h-full content-center"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            {categories.map((category) => (
              <div 
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex flex-col items-center justify-center gap-2 cursor-pointer transition flex-shrink-0 h-full border-b-[2px] pt-3 px-1 ${
                  activeCategory === category.id 
                    ? 'border-neutral-900 text-neutral-900 opacity-100' 
                    : 'border-transparent text-neutral-600 opacity-70 hover:opacity-100 hover:border-neutral-300'
                }`}
              >
                <category.icon size={24} strokeWidth={activeCategory === category.id ? 2 : 1.5} />
                <span className={`text-[12px] font-semibold whitespace-nowrap mb-1 ${activeCategory === category.id ? 'text-neutral-900' : 'text-neutral-600'}`}>
                  {category.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
