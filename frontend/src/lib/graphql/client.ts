import { GraphQLClient } from 'graphql-request';
import { env } from '@/lib/env';
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';

/**
 * GraphQL Client Configuration
 * 
 * This client is configured to:
 * - Send requests to the backend GraphQL endpoint
 * - Include Bearer token in Authorization header
 * - Handle errors gracefully
 * - Support TypedDocumentNode for full type safety
 */

const getGraphQLUrl = () => {
    // Always use full URL for GraphQLClient
    if (typeof window !== 'undefined') {
        // In browser, use current origin with API path
        return `${window.location.origin}/api/graphql`;
    }
    // On server, use localhost
    return 'http://localhost:4000/graphql';
};

const getAuthHeaders = (): Record<string, string> => {
    if (typeof window === 'undefined') return {};
    
    const token = localStorage.getItem('accessToken');
    if (!token) return {};
    
    return {
        Authorization: `Bearer ${token}`,
    };
};

export const graphqlClient = new GraphQLClient(getGraphQLUrl(), {
    credentials: 'include',
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Helper function to execute GraphQL requests with error handling
 * Uses TypedDocumentNode for automatic type inference
 */
export async function executeGraphQL<TResult, TVariables extends Record<string, unknown> = Record<string, unknown>>(
    document: TypedDocumentNode<TResult, TVariables>,
    variables?: TVariables
): Promise<TResult> {
    try {
        const headers = getAuthHeaders();
        graphqlClient.setHeaders(headers);
        
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return await graphqlClient.request(document, ...(variables ? [variables] : []) as any);
    } catch (error) {
        if (env.NODE_ENV === 'development') {
            throw error;
        }
        throw error;
    }
}

/**
 * Helper function to execute GraphQL file upload requests
 * Uses fetch with multipart/form-data for file uploads
 */
export async function executeGraphQLUpload<TResult, TVariables extends Record<string, unknown> = Record<string, unknown>>(
    document: TypedDocumentNode<TResult, TVariables>,
    variables: TVariables
): Promise<TResult> {
    try {
        const headers = getAuthHeaders();
        
        // Create FormData for multipart upload
        const formData = new FormData();
        
        // Extract file from variables
        let fileVariable: File | null = null;
        let fileKey: string | null = null;
        const cleanVariables: Record<string, unknown> = {};
        
        for (const [key, value] of Object.entries(variables)) {
            if (value instanceof File) {
                fileVariable = value;
                fileKey = key;
                cleanVariables[key] = null; // Will be mapped in operations
            } else {
                cleanVariables[key] = value;
            }
        }
        
        // Extract query string from the .graphql file
        // For UploadPropertyImage mutation
        const uploadMutationQuery = `
mutation UploadPropertyImage(
  $propertyId: Int!
  $file: Upload!
  $caption: String
  $isCover: Boolean
  $sortOrder: Int
) {
  uploadPropertyImage(
    propertyId: $propertyId
    file: $file
    caption: $caption
    isCover: $isCover
    sortOrder: $sortOrder
  ) {
    success
    message
    data {
      pro_pho_id
      pro_pho_name
      pro_pho_caption
      pro_pho_is_cover
      pro_pho_sort_order
      image_url
    }
  }
}
        `.trim();
        
        // GraphQL multipart request spec
        const operations = {
            query: uploadMutationQuery,
            variables: cleanVariables,
        };
        
        formData.append('operations', JSON.stringify(operations));
        
        if (fileVariable && fileKey) {
            const map = {
                '0': [`variables.${fileKey}`],
            };
            formData.append('map', JSON.stringify(map));
            formData.append('0', fileVariable);
        }
        
        const response = await fetch(getGraphQLUrl(), {
            method: 'POST',
            headers: {
                ...headers,
                // Don't set Content-Type - browser will set it with boundary
            },
            body: formData,
            credentials: 'include',
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.errors) {
            throw new Error(result.errors[0]?.message || 'GraphQL error');
        }
        
        return result.data as TResult;
    } catch (error) {
        throw error;
    }
}
