interface ListingProgressProps {
  completedCount: number;
  totalSteps: number;
}

/**
 * Listing Progress Component
 * Shows progress bar for property listing creation
 * 
 * Following rulebook: Component-first architecture
 */
export function ListingProgress({ completedCount, totalSteps }: ListingProgressProps) {
  const percentage = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-gray-700">
          {completedCount} of {totalSteps} steps completed
        </span>
        <span className="font-medium text-gray-700">{percentage}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full bg-[#8B4513] transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
