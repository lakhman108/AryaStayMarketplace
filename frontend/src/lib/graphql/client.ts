import { GraphQLClient } from 'graphql-request';
import { env } from '@/lib/env';
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';

/**
 * GraphQL Client Configuration
 * 
 * This client is configured to:
 * - Send requests to the backend GraphQL endpoint
 * - Include credentials (cookies) for authentication
 * - Handle errors gracefully
 * - Support TypedDocumentNode for full type safety
 */

// Construct absolute URL for GraphQL client
const getGraphQLUrl = () => {
    // In browser, use relative URL that will be proxied
    if (typeof window !== 'undefined') {
        return `${window.location.origin}${env.NEXT_PUBLIC_GRAPHQL_URL}`;
    }
    // On server, use direct backend URL
    return 'http://localhost:4000/graphql';
};

export const graphqlClient = new GraphQLClient(getGraphQLUrl(), {
    credentials: 'include', // Include cookies for authentication
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Helper function to execute GraphQL requests with error handling
 * Uses TypedDocumentNode for automatic type inference
 */
export async function executeGraphQL<TResult, TVariables>(
    document: TypedDocumentNode<TResult, TVariables>,
    variables?: TVariables
): Promise<TResult> {
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data = await graphqlClient.request(document, variables as any);
        return data;
    } catch (error) {
        // Error will be logged by error monitoring service in production
        if (env.NODE_ENV === 'development') {
            // eslint-disable-next-line no-console
            console.error('GraphQL Request Error:', error);
        }
        throw error;
    }
}
