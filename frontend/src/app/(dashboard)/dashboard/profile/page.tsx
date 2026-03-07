'use client';

import { useUser } from '@/hooks/use-user';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Mail, Phone, MapPin, Calendar, Shield } from 'lucide-react';

export default function ProfilePage() {
  const { data, isLoading, error, refetch } = useUser();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <Card>
          <CardHeader>
            <div className="h-6 w-32 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-48 animate-pulse rounded bg-gray-200" />
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded bg-gray-200" />
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-12">
        <p className="text-red-600">Failed to load profile</p>
        <Button onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  const user = data?.getMe?.data;

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 py-12">
        <p className="text-gray-600">No profile data found</p>
        <Button onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600">View and manage your account information</p>
        </div>
        <div className="flex gap-3">
          {user.roles?.includes('host') && (
            <Button
              variant="outline"
              onClick={() => router.push('/become-a-host')}
              className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
            >
              Switch to Host
            </Button>
          )}
          <Button onClick={() => router.push('/dashboard/profile/edit')}>
            Edit Profile
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Your account details and contact information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Name */}
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
              <span className="text-lg font-semibold text-gray-700">
                {user.usr_first_name?.[0] || user.usr_email?.[0]?.toUpperCase()}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Full Name</p>
              <p className="font-medium text-gray-900">
                {user.usr_first_name || user.usr_last_name
                  ? `${user.usr_first_name || ''} ${user.usr_last_name || ''}`.trim()
                  : 'Not provided'}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
              <Mail className="h-5 w-5 text-gray-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium text-gray-900">{user.usr_email}</p>
            </div>
          </div>

          {/* Phone */}
          {user.usr_phone_number && (
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                <Phone className="h-5 w-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Phone Number</p>
                <p className="font-medium text-gray-900">{user.usr_phone_number}</p>
              </div>
            </div>
          )}

          {/* Address */}
          {(user.usr_address_line1 || user.usr_city) && (
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                <MapPin className="h-5 w-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Address</p>
                <div className="space-y-1 font-medium text-gray-900">
                  {user.usr_address_line1 && <p>{user.usr_address_line1}</p>}
                  {user.usr_address_line2 && <p>{user.usr_address_line2}</p>}
                  {user.usr_city && (
                    <p>
                      {user.usr_city}
                      {user.usr_postcode && `, ${user.usr_postcode}`}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Roles */}
          {user.roles && user.roles.length > 0 && (
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                <Shield className="h-5 w-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Roles</p>
                <div className="flex flex-wrap gap-2">
                  {user.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full bg-[#8B4513] px-3 py-1 text-sm font-medium text-white"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Account Created */}
          {user.usr_created_at && (
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                <Calendar className="h-5 w-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="font-medium text-gray-900">
                  {new Date(user.usr_created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          )}

          {/* Last Login */}
          {user.usr_last_login ? (() => {
            // Handle Unix timestamp string or ISO date string
            let date;
            const timestamp = parseInt(user.usr_last_login);
            if (!isNaN(timestamp) && timestamp > 0) {
              // Check if it's in seconds or milliseconds
              // Timestamps after year 2000 in seconds are > 946684800
              // Timestamps in milliseconds are much larger (> 946684800000)
              if (timestamp < 10000000000) {
                // It's in seconds, convert to milliseconds
                date = new Date(timestamp * 1000);
              } else {
                // It's already in milliseconds
                date = new Date(timestamp);
              }
            } else {
              // Try parsing as date string
              date = new Date(user.usr_last_login);
            }
            
            const isValidDate = !isNaN(date.getTime()) && date.getFullYear() > 2000;
            
            return (
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                  <Calendar className="h-5 w-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Last Login</p>
                  <p className="font-medium text-gray-900">
                    {isValidDate ? date.toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    }) : 'Never'}
                  </p>
                </div>
              </div>
            );
          })() : null}
        </CardContent>
      </Card>
    </div>
  );
}
