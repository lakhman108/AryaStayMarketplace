'use client';

import { useState, useEffect, useRef } from 'react';
import { Navbar } from '@/components/home/navbar';
import { AuthFlow } from '@/components/auth/auth-flow';
import type { AuthMode } from '@/components/auth/auth-flow';
import { PropertyScroll } from '@/components/home/property-scroll';
import { Property } from '@/components/home/property-card';

export default function WebsitePage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [isHostIntent, setIsHostIntent] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for components
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Only update state when it actually needs to change
      if (currentScrollY <= 20) {
        setIsExpanded(prev => prev === true ? prev : true);
      } else {
        setIsExpanded(prev => prev === false ? prev : false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openAuth = (mode: AuthMode, hostIntent = false) => {
    setAuthMode(mode);
    setIsHostIntent(hostIntent);
    setIsAuthOpen(true);
  };

  // Sample property data sets with placeholder images
  const northGoaProperties: Property[] = [
    { id: 101, location: 'Assagao', type: 'Villa', rating: 4.87, category: '37,735 for 2 nights', price: 37735, reviews: 124, isFavorite: false, image: 'https://picsum.photos/seed/villa1/800/600' },
    { id: 102, location: 'Assagao', type: 'Villa', rating: 5.0, category: '43,490 for 2 nights', price: 43490, reviews: 86, isFavorite: true, image: 'https://picsum.photos/seed/villa2/800/600' },
    { id: 103, location: 'Candolim', type: 'Apartment', rating: 4.93, category: '15,485 for 2 nights', price: 15485, reviews: 210, isFavorite: false, image: 'https://picsum.photos/seed/apt1/800/600' },
    { id: 104, location: 'Assagao', type: 'Home', rating: 4.96, category: '16,833 for 2 nights', price: 16833, reviews: 42, isFavorite: false, image: 'https://picsum.photos/seed/home1/800/600' },
    { id: 105, location: 'Mapusa', type: 'Villa', rating: 5.0, category: '23,220 for 2 nights', price: 23220, reviews: 15, isFavorite: false, image: 'https://picsum.photos/seed/villa3/800/600' },
    { id: 106, location: 'Anjuna', type: 'Flat', rating: 5.0, category: '12,553 for 2 nights', price: 12553, reviews: 98, isFavorite: true, image: 'https://picsum.photos/seed/flat1/800/600' },
    { id: 107, location: 'Candolim', type: 'Apartment', rating: 4.91, category: '13,352 for 2 nights', price: 13352, reviews: 156, isFavorite: false, image: 'https://picsum.photos/seed/apt2/800/600' },
    { id: 108, location: 'Vagator', type: 'Villa', rating: 4.85, category: '28,500 for 2 nights', price: 28500, reviews: 45, isFavorite: false, image: 'https://picsum.photos/seed/villa4/800/600' },
    { id: 109, location: 'Siolim', type: 'Home', rating: 4.98, category: '14,200 for 2 nights', price: 14200, reviews: 67, isFavorite: false, image: 'https://picsum.photos/seed/home2/800/600' },
  ];

  const udaipurProperties: Property[] = [
    { id: 201, location: 'Fateh Sagar', type: 'Apartment', rating: 4.88, category: '4,052 for 2 nights', price: 4052, reviews: 156, isFavorite: false, image: 'https://picsum.photos/seed/udaipur1/800/600' },
    { id: 202, location: 'Udaipur', type: 'Apartment', rating: 4.87, category: '17,073 for 2 nights', price: 17073, reviews: 42, isFavorite: true, image: 'https://picsum.photos/seed/udaipur2/800/600' },
    { id: 203, location: 'Udaipur', type: 'Hut', rating: 5.0, category: '6,765 for 2 nights', price: 6765, reviews: 12, isFavorite: false, image: 'https://picsum.photos/seed/hut1/800/600' },
    { id: 204, location: 'Udaipur', type: 'Villa', rating: 4.97, category: '7,986 for 2 nights', price: 7986, reviews: 88, isFavorite: false, image: 'https://picsum.photos/seed/udaipur3/800/600' },
    { id: 205, location: 'Udaipur', type: 'Farm stay', rating: 5.0, category: '11,412 for 2 nights', price: 11412, reviews: 34, isFavorite: true, image: 'https://picsum.photos/seed/farm1/800/600' },
    { id: 206, location: 'Fateh Sagar', type: 'Flat', rating: 5.0, category: '9,230 for 2 nights', price: 9230, reviews: 21, isFavorite: false, image: 'https://picsum.photos/seed/flat2/800/600' },
    { id: 207, location: 'Udaipur', type: 'Home', rating: 4.93, category: '4,793 for 2 nights', price: 4793, reviews: 55, isFavorite: false, image: 'https://picsum.photos/seed/udaipur4/800/600' },
    { id: 208, location: 'Lake Pichola', type: 'Heritage', rating: 4.99, category: '22,400 for 2 nights', price: 22400, reviews: 120, isFavorite: false, image: 'https://picsum.photos/seed/heritage1/800/600' },
    { id: 209, location: 'City Center', type: 'Hotel', rating: 4.78, category: '5,500 for 2 nights', price: 5500, reviews: 89, isFavorite: false, image: 'https://picsum.photos/seed/hotel1/800/600' },
  ];

  const southGoaProperties: Property[] = [
    { id: 301, location: 'Varca', type: 'Villa', rating: 5.0, category: '31,951 for 2 nights', price: 31951, reviews: 45, isFavorite: false, image: 'https://picsum.photos/seed/southgoa1/800/600' },
    { id: 302, location: 'Colva', type: 'Home', rating: 4.89, category: '16,000 for 2 nights', price: 16000, reviews: 18, isFavorite: false, image: 'https://picsum.photos/seed/southgoa2/800/600' },
    { id: 303, location: 'Colva', type: 'Villa', rating: 4.96, category: '22,824 for 2 nights', price: 22824, reviews: 110, isFavorite: true, image: 'https://picsum.photos/seed/southgoa3/800/600' },
    { id: 304, location: 'Canacona', type: 'Flat', rating: 5.0, category: '11,869 for 2 nights', price: 11869, reviews: 76, isFavorite: false, image: 'https://picsum.photos/seed/southgoa4/800/600' },
    { id: 305, location: 'Varca', type: 'Villa', rating: 4.93, category: '13,349 for 2 nights', price: 13349, reviews: 92, isFavorite: false, image: 'https://picsum.photos/seed/southgoa5/800/600' },
    { id: 306, location: 'South Goa', type: 'Villa', rating: 5.0, category: '62,857 for 2 nights', price: 62857, reviews: 14, isFavorite: false, image: 'https://picsum.photos/seed/southgoa6/800/600' },
    { id: 307, location: 'Colva', type: 'Villa', rating: 4.98, category: '25,762 for 2 nights', price: 25762, reviews: 63, isFavorite: false, image: 'https://picsum.photos/seed/southgoa7/800/600' },
    { id: 308, location: 'Benaulim', type: 'Cottage', rating: 4.92, category: '12,000 for 2 nights', price: 12000, reviews: 33, isFavorite: false, image: 'https://picsum.photos/seed/cottage1/800/600' },
    { id: 309, location: 'Palolem', type: 'Hut', rating: 4.75, category: '8,500 for 2 nights', price: 8500, reviews: 21, isFavorite: false, image: 'https://picsum.photos/seed/hut2/800/600' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        onAuthOpen={openAuth}
        isExpanded={isExpanded}
        onExpand={() => setIsExpanded(true)}
        isLoading={isLoading}
      />

      <main className={`transition-all duration-500 ease-in-out ${isExpanded ? 'pt-[250px]' : 'pt-[105px]'} max-w-[1760px] mx-auto px-6 md:px-10 lg:px-16 xl:px-[130px] flex flex-col gap-10`}>

        {/* Category Collections with Airbnb spacing */}
        <div className="flex flex-col gap-4">
          <PropertyScroll
            title="Stay in North Goa"
            properties={northGoaProperties}
            isLoading={isLoading}
          />

          <PropertyScroll
            title="Popular homes in Udaipur"
            properties={udaipurProperties}
            isLoading={isLoading}
          />

          <PropertyScroll
            title="Available next month in South Goa"
            properties={southGoaProperties}
            isLoading={isLoading}
          />
        </div>

      </main>

      <AuthFlow
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        isHostIntent={isHostIntent}
      />
    </div>
  );
}
