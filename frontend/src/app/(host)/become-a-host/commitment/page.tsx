'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function CommunityCommitmentPage() {
  const router = useRouter();

  const handleAgree = () => {
    router.push('/become-a-host');
  };

  const handleDecline = () => {
    router.push('/dashboard/profile');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-16">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <Image
              src="/logo-brown.svg"
              alt="Arya Stay"
              width={120}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </div>

          {/* Title */}
          <h1 className="mb-2 text-center text-xl font-semibold text-gray-900">
            Our community commitment
          </h1>

          {/* Main Message */}
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
            Arya Stay is a community where anyone can belong
          </h2>

          {/* Description */}
          <p className="mb-8 text-center text-gray-600">
            To ensure this, we&apos;re asking you to commit to the following:
          </p>

          {/* Commitment Text */}
          <div className="mb-8 rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-700">
              I agree to treat everyone in the Arya Stay community—regardless of their race,
              religion, national origin, ethnicity, disability, sex, gender identity, sexual
              orientation, or age—with respect, and without judgement or bias.
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleAgree}
              className="h-12 w-full bg-[#8B4513] text-white hover:bg-[#6B3410]"
            >
              Agree and continue
            </Button>
            <Button
              onClick={handleDecline}
              variant="outline"
              className="h-12 w-full border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Decline
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
