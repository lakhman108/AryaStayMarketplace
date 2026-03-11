import { Heart, Star } from 'lucide-react';
import Image from 'next/image';

export interface Property {
  id: number;
  location: string;
  type: string;
  rating: number;
  category: string;
  price: number;
  reviews: number;
  isFavorite: boolean;
  image?: string;
  distance?: string;
  dates?: string;
}

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="cursor-pointer group flex flex-col gap-2.5 min-w-[190px] sm:min-w-[230px] w-full max-w-[280px]">
      {/* Image Container */}
      <div className="aspect-square relative overflow-hidden rounded-[12px] bg-neutral-100">
        {/* Main Image */}
        <div className="absolute inset-0 bg-neutral-200 overflow-hidden">
          {property.image ? (
            <Image 
              src={property.image} 
              alt={property.location}
              fill
              className="object-cover group-hover:scale-105 transition duration-500 ease-out"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center">
              <div className="text-neutral-400 font-medium text-sm">Property Image</div>
            </div>
          )}
        </div>
        
        {/* Favorite Button Overlay - Tighter & More Refined */}
        <div className="absolute top-3 right-3 z-10">
          <button className="p-1 transition active:scale-90 opacity-90 hover:opacity-100">
            <Heart 
              size={24} 
              className={`${property.isFavorite ? 'fill-brand-secondary stroke-brand-secondary' : 'fill-black/30 stroke-white'}`} 
              strokeWidth={2}
            />
          </button>
        </div>

        {/* Guest Favorite Badge - Exact Airbnb Style */}
        {property.rating >= 4.9 && (
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.1)] border border-black/5 flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-neutral-800 tracking-tight">Guest favorite</span>
          </div>
        )}
      </div>

      {/* Text Info - Airbnb High Fidelity Typography */}
      <div className="flex flex-col">
        <div className="flex flex-row items-center justify-between gap-2 overflow-hidden">
          <h3 className="font-bold text-[14px] leading-tight text-neutral-900 truncate">
            {property.type} in {property.location}
          </h3>
          <div className="flex flex-row items-center gap-1 shrink-0">
            <Star size={12} fill="currentColor" stroke="currentColor" className="text-neutral-900" />
            <span className="text-[14px] text-neutral-900 font-medium tabular-nums">{property.rating}</span>
          </div>
        </div>
        
        {/* Metadata Lines - More compact and grayish */}
        <div className="flex flex-col mt-0.5">
          <span className="text-[13px] text-neutral-500 leading-normal ">{property.category}</span>
          {/* <span className="text-[13px] text-neutral-500 leading-normal">{"Aug 24 - 29"}</span> */}
        </div>

        {/* Pricing - Correct bold/normal balance */}
        <div className="flex flex-row items-baseline gap-1 mt-1.5">
          <span className="font-bold text-[14px] text-neutral-900">₹{property.price.toLocaleString()}</span>
          <span className="text-[14px] text-neutral-900 font-normal">night</span>
        </div>
      </div>
    </div>
  );
}
