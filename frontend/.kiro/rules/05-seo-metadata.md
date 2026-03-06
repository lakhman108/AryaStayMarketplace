# SEO & Metadata

## 20. SEO & METADATA RULES (MANDATORY)

All pages must follow Next.js App Router SEO standards.

Every page MUST export metadata using the Next.js Metadata API.

Each page must define:
- title
- description
- canonical URL
- OpenGraph metadata
- Twitter metadata

Metadata must be generated from a shared helper.
Never hardcode metadata inside components.

Create shared helper:
```
lib/seo.ts
```

Required features:
- metadataBase from NEXT_PUBLIC_APP_URL
- canonical URLs for every page
- default OpenGraph image (/og.png)

Robots & Sitemap are mandatory.

Create:
```
app/robots.ts
app/sitemap.ts
```

All marketing pages must include structured data (JSON-LD).

Images must always include alt text.

Use semantic headings:
Only one H1 per page.
