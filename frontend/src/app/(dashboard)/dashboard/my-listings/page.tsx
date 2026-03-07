'use client';

import { PropertyListingsGrid } from '@/components/property/property-listings-grid';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default function MyListingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Property Listings</h1>
            <p className="mt-2 text-gray-600">
              View and manage all your property listings
            </p>
          </div>
          
          <Link
            href="/become-a-host"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
          >
            <Plus className="h-5 w-5" />
            Add New Property
          </Link>
        </div>

        {/* Property Grid */}
        <PropertyListingsGrid limit={12} />
      </div>
    </div>
  );
}
