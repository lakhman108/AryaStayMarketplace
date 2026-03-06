# Performance Budget

## 27. PERFORMANCE BUDGET

Target metrics:

- Lighthouse score ≥ 90
- LCP < 2.5s
- TTFB < 500ms

Mandatory practices:

- Use next/image for all images.
- Use next/font for fonts.
- Lazy load heavy components.
- Use dynamic imports where possible.
- Avoid unnecessary re-renders.
- Use Server Components by default.

Bundle size must be monitored in CI.

---

## Image Optimization

```tsx
import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Hero image"
  width={1200}
  height={600}
  priority // for above-the-fold images
/>
```

---

## Dynamic Imports

```tsx
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./heavy-component'), {
  loading: () => <p>Loading...</p>,
  ssr: false, // disable SSR if not needed
});
```

---

## Server Components (Default)

```tsx
// app/page.tsx - Server Component by default
export default async function Page() {
  const data = await fetchData(); // can fetch directly
  return <div>{data}</div>;
}
```

Only use 'use client' when needed:
- Event handlers
- useState, useEffect
- Browser APIs
- Third-party libraries that need client
