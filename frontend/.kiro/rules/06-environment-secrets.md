# Environment & Secrets

## 21. ENVIRONMENT & SECRETS RULES

Environment files:
```
.env.local
.env.development
.env.staging
.env.production
```

### Rules:

- NEVER commit any .env file.
- NEVER hardcode URLs, tokens, secrets.
- All environment variables must be validated at runtime.

Use Zod for validation.

Application MUST crash if env validation fails.

All public variables must use prefix:
```
NEXT_PUBLIC_
```

### Example Environment Validation:

```typescript
// lib/env.ts
import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url(),
  NEXT_PUBLIC_API_URL: z.string(),
  NEXT_PUBLIC_GRAPHQL_URL: z.string(),
  NODE_ENV: z.enum(['development', 'test', 'production']),
});

const _env = envSchema.safeParse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_GRAPHQL_URL: process.env.NEXT_PUBLIC_GRAPHQL_URL,
  NODE_ENV: process.env.NODE_ENV,
});

if (!_env.success) {
  console.error('❌ Invalid environment variables:', _env.error.format());
  throw new Error('Invalid environment variables');
}

export const env = _env.data;
```
