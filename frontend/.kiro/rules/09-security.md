# Security Best Practices

## 26. SECURITY BEST PRACTICES

Mandatory security rules:

- Never store tokens in localStorage.
- Use HttpOnly cookies for authentication.
- Sanitize all user input.
- Implement rate limiting on APIs.
- Enable security headers (CSP, XSS protection).
- Use HTTPS in all environments except local.

Secrets must never appear in client bundle.

---

## Security Headers

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      }
    ];
  },
};
```

---

## Input Sanitization

```typescript
import DOMPurify from 'isomorphic-dompurify';

export const sanitizeInput = (input: string): string => {
  return DOMPurify.sanitize(input);
};
```

---

## Authentication Pattern

```typescript
// Use HttpOnly cookies
// Backend sets cookie:
res.cookie('token', jwt, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
});

// Frontend automatically sends cookie with requests
// No need to store token in localStorage
```
