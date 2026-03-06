import { executeGraphQL } from '@/lib/graphql/client';
import { HEALTH_CHECK_QUERY } from '@/lib/graphql/queries/health';
import { apiClient } from '@/lib/api-client';

/**
 * Health Service
 * 
 * Provides methods to check the health of both REST and GraphQL APIs
 */
export class HealthService {
    /**
     * Check GraphQL API health using introspection query
     */
    static async checkGraphQLHealth(): Promise<{
        status: 'healthy' | 'unhealthy';
        message: string;
        timestamp: string;
    }> {
        try {
            const data = await executeGraphQL(HEALTH_CHECK_QUERY);

            if (data.__schema?.queryType?.name) {
                return {
                    status: 'healthy',
                    message: 'GraphQL API is responding',
                    timestamp: new Date().toISOString(),
                };
            }

            return {
                status: 'unhealthy',
                message: 'GraphQL API returned unexpected response',
                timestamp: new Date().toISOString(),
            };
        } catch (error) {
            return {
                status: 'unhealthy',
                message: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
            };
        }
    }

    /**
     * Check REST API health using /health endpoint
     */
    static async checkRESTHealth(): Promise<{
        status: 'healthy' | 'unhealthy';
        message: string;
        timestamp: string;
    }> {
        try {
            const response = await apiClient.get<{
                status: string;
                timestamp: string;
            }>('/health');

            if (response.success && response.data?.status === 'OK') {
                return {
                    status: 'healthy',
                    message: 'REST API is responding',
                    timestamp: response.data.timestamp,
                };
            }

            return {
                status: 'unhealthy',
                message: 'REST API returned unexpected response',
                timestamp: new Date().toISOString(),
            };
        } catch (error) {
            return {
                status: 'unhealthy',
                message: error instanceof Error ? error.message : 'Unknown error',
                timestamp: new Date().toISOString(),
            };
        }
    }

    /**
     * Check both APIs health
     */
    static async checkAllHealth() {
        const [graphql, rest] = await Promise.all([
            this.checkGraphQLHealth(),
            this.checkRESTHealth(),
        ]);

        return {
            graphql,
            rest,
            overall: graphql.status === 'healthy' && rest.status === 'healthy' ? 'healthy' : 'unhealthy',
        };
    }
}
