import { PropertyListingsGrid } from '@/components/property/property-listings-grid';

export default function PropertiesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Properties</h1>
        <p className="mt-2 text-gray-600">
          Manage your property listings and track their performance
        </p>
      </div>

      <PropertyListingsGrid />
    </div>
  );
}
