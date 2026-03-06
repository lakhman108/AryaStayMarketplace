import { QueryClient } from '@tanstack/react-query';

/**
 * React Query Client Configuration
 * 
 * Default settings:
 * - Queries are cached for 5 minutes
 * - Stale time is 1 minute (data is considered fresh for 1 minute)
 * - Failed queries retry 3 times with exponential backoff
 * - Errors are not shown in production
 */
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 60 * 1000, // 1 minute
            gcTime: 5 * 60 * 1000, // 5 minutes (formerly cacheTime)
            retry: 3,
            retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
            refetchOnWindowFocus: false,
        },
        mutations: {
            retry: 1,
        },
    },
});
