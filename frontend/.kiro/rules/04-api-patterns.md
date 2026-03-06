# API Patterns & Integration

## 25. API LAYER RULES

Never call fetch directly inside components.

All network calls must go through API client layer.

Create:
```
lib/api-client.ts
```

### Flow:
```
components → hooks → services → api client → API
```

API calls must:
- handle errors
- handle auth cookies
- return typed responses

---

## API Client Implementation

**Example:**
```typescript
// lib/api-client.ts
import { env } from './env';

type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    try {
      const response = await fetch(url, { 
        ...options, 
        headers,
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          success: false,
          error: errorData.message || `Request failed with status ${response.status}`,
        };
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred',
      };
    }
  }

  get<T>(endpoint: string, options?: RequestInit) {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  post<T>(endpoint: string, body: unknown, options?: RequestInit) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  put<T>(endpoint: string, body: unknown, options?: RequestInit) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  delete<T>(endpoint: string, options?: RequestInit) {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

export const apiClient = new ApiClient(env.NEXT_PUBLIC_API_URL);
```

---

## Next.js API Proxy (MANDATORY)

Never call backend directly from browser. Use Next.js rewrites.

**next.config.ts:**
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:4000/:path*',
      },
    ];
  },
};

export default nextConfig;
```

**Environment variables:**
```env
NEXT_PUBLIC_API_URL=/api
NEXT_PUBLIC_GRAPHQL_URL=/api/graphql
```

### Why This is Better:
1. No CORS issues - proxy happens server-side
2. Backend URL not exposed to client
3. Works in production without changes
4. Industry-standard Next.js pattern
5. Single source of truth for API routing

---

## GraphQL Integration

### GraphQL Client Setup

```typescript
// lib/graphql/client.ts
import { GraphQLClient } from 'graphql-request';
import { env } from '@/lib/env';
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';

const getGraphQLUrl = () => {
  // In browser, use relative URL that will be proxied
  if (typeof window !== 'undefined') {
    return `${window.location.origin}${env.NEXT_PUBLIC_GRAPHQL_URL}`;
  }
  // On server, use direct backend URL
  return 'http://localhost:4000/graphql';
};

export const graphqlClient = new GraphQLClient(getGraphQLUrl(), {
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function executeGraphQL<TResult, TVariables>(
  document: TypedDocumentNode<TResult, TVariables>,
  variables?: TVariables
): Promise<TResult> {
  try {
    const data = await graphqlClient.request(document, variables as any);
    return data;
  } catch (error) {
    if (env.NODE_ENV === 'development') {
      console.error('GraphQL Request Error:', error);
    }
    throw error;
  }
}
```

### GraphQL Codegen Setup

Install dependencies:
```bash
npm install --save-dev @graphql-codegen/cli @graphql-codegen/typescript @graphql-codegen/typescript-operations @graphql-codegen/typed-document-node
npm install graphql-request @graphql-typed-document-node/core
```

**codegen.ts:**
```typescript
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:4000/graphql',
  documents: ['src/**/*.{ts,tsx,graphql}'],
  generates: {
    'src/lib/graphql/generated/graphql.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typed-document-node',
      ],
      config: {
        skipTypename: false,
        withHooks: false,
        withHOC: false,
        withComponent: false,
        scalars: {
          DateTime: 'string',
          JSON: 'Record<string, any>',
          Upload: 'File',
        },
      },
    },
  },
  ignoreNoDocuments: true,
};

export default config;
```

### GraphQL Query Workflow

1. Create `.graphql` file:
```graphql
# src/lib/graphql/queries/user.graphql
query GetUser($id: ID!) {
  user(id: $id) {
    id
    name
    email
  }
}
```

2. Run codegen:
```bash
npm run codegen
```

3. Export generated document:
```typescript
// src/lib/graphql/queries/user.ts
export { GetUserDocument as GET_USER_QUERY } from '../generated/graphql';
```

4. Use in service:
```typescript
// src/services/user.service.ts
import { executeGraphQL } from '@/lib/graphql/client';
import { GET_USER_QUERY } from '@/lib/graphql/queries/user';

export class UserService {
  static async getUser(id: string) {
    return executeGraphQL(GET_USER_QUERY, { id });
  }
}
```

5. Use in hook:
```typescript
// src/hooks/use-user.ts
import { useQuery } from '@tanstack/react-query';
import { UserService } from '@/services/user.service';

export const useUser = (id: string) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => UserService.getUser(id),
  });
};
```
