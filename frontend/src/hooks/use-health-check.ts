import { useQuery } from '@tanstack/react-query';
import { HealthService } from '@/services/health.service';

/**
 * Hook to check GraphQL API health
 */
export function useGraphQLHealth() {
    return useQuery({
        queryKey: ['health', 'graphql'],
        queryFn: () => HealthService.checkGraphQLHealth(),
        refetchInterval: 30000, // Refetch every 30 seconds
        retry: 1,
    });
}

/**
 * Hook to check REST API health
 */
export function useRESTHealth() {
    return useQuery({
        queryKey: ['health', 'rest'],
        queryFn: () => HealthService.checkRESTHealth(),
        refetchInterval: 30000, // Refetch every 30 seconds
        retry: 1,
    });
}

/**
 * Hook to check all APIs health
 */
export function useAllHealth() {
    return useQuery({
        queryKey: ['health', 'all'],
        queryFn: () => HealthService.checkAllHealth(),
        refetchInterval: 30000, // Refetch every 30 seconds
        retry: 1,
    });
}
