'use client';

import { PROPERTY_STRUCTURES } from '@/lib/constants/property-types';
import { cn } from '@/lib/utils';

interface PropertyTypeSelectorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function PropertyTypeSelector({
  value,
  onChange,
  className,
}: PropertyTypeSelectorProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4', className)}>
      {PROPERTY_STRUCTURES.map((structure) => (
        <button
          key={structure.id}
          type="button"
          onClick={() => onChange(structure.id)}
          className={cn(
            'flex flex-col items-center justify-center gap-3 rounded-xl border-2 p-6 transition-all hover:border-gray-400',
            value === structure.id
              ? 'border-[#8B4513] bg-[#8B4513]/5'
              : 'border-gray-200 bg-white'
          )}
        >
          <span className="text-4xl">{structure.icon}</span>
          <span className="text-center text-sm font-medium text-gray-900">
            {structure.label}
          </span>
        </button>
      ))}
    </div>
  );
}
