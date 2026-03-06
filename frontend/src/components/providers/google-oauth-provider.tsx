'use client';

import { GoogleOAuthProvider } from '@react-oauth/google';

/**
 * Google OAuth Provider
 * Wraps app with Google OAuth context
 * 
 * Following rulebook:
 * - Component-first architecture
 * - Environment variables for configuration
 */
export function GoogleAuthProvider({ children }: { children: React.ReactNode }) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  if (!clientId) {
    // Google OAuth not configured - app will work without it
    return <>{children}</>;
  }

  return (
    <GoogleOAuthProvider clientId={clientId}>
      {children}
    </GoogleOAuthProvider>
  );
}
