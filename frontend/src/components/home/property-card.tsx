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
    <div className="cursor-pointer group flex flex-col gap-2 shrink-0 snap-start
      w-[calc(50%-6px)] 
      min-[744px]:w-[calc(33.333%-8px)] 
      min-[950px]:w-[calc(25%-9px)] 
      min-[1128px]:w-[calc(20%-9.6px)] 
      min-[1440px]:w-[calc(16.666%-10px)] 
      min-[1640px]:w-[calc(14.285%-10.3px)]">
      {/* Image Container */}
      <div className="aspect-[250/238] relative overflow-hidden rounded-[12px] bg-neutral-100">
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
            <div className="absolute inset-0 bg-linear-to-br from-neutral-200 to-neutral-300 flex items-center justify-center">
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
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.1)] border border-black/5 flex items-center gap-1.5 pointer-events-none">
            <span className="text-[12px] font-bold text-black tracking-tight">Guest favorite</span>
          </div>
        )}
      </div>

      {/* Text Info - Airbnb Style Layout */}
      <div className="flex flex-col gap-0">
        {/* Property Title */}
        <h3 className="font-semibold text-[13px] leading-[18px] text-[#222222] truncate">
          {property.type} in {property.location}
        </h3>

        {/* Price and Rating on same line - Airbnb style */}
        <div className="flex flex-row items-center justify-start gap-1 mt-0">
          <div className="flex flex-row items-baseline gap-1">
            <span className="font-semibold text-[13px] text-[#222222]">
              ₹{property.price.toLocaleString()}
            </span>
            <span className="text-[13px] text-[#222222] font-normal">
              for 2 nights
            </span>
          </div>

          <span className="text-[#222222] text-[12px]">·</span>

          <div className="flex flex-row items-center gap-1">
            <Star size={10} fill="currentColor" stroke="currentColor" className="text-[#222222]" />
            <span className="text-[13px] text-[#222222] font-normal">
              {property.rating}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PropertySkeleton() {
  return (
    <div className="flex flex-col gap-2 shrink-0 snap-start
      w-[calc(50%-6px)] 
      min-[744px]:w-[calc(33.333%-8px)] 
      min-[950px]:w-[calc(25%-9px)] 
      min-[1128px]:w-[calc(20%-9.6px)] 
      min-[1440px]:w-[calc(16.666%-10px)] 
      min-[1640px]:w-[calc(14.285%-10.3px)] animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-[250/238] relative overflow-hidden rounded-[12px] bg-neutral-200" />
      
      {/* Text Skeletons */}
      <div className="flex flex-col gap-2 mt-1">
        <div className="h-4 bg-neutral-200 rounded w-3/4" />
        <div className="flex gap-2">
          <div className="h-3 bg-neutral-100 rounded w-1/2" />
          <div className="h-3 bg-neutral-100 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}