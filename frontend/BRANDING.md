# Arya Stay Branding Assets

## Favicon Files

The following favicon files have been added to the project (orange/brown version for better visibility):

- `/public/favicon.svg` - SVG favicon (orange/brown color)
- `/public/favicon.png` - PNG favicon fallback
- `/public/favicon-16x16.png` - 16x16 favicon
- `/public/favicon-32x32.png` - 32x32 favicon
- `/public/apple-touch-icon.png` - Apple touch icon

## Logo Files

- `/public/logo.svg` - Arya Stay logo (cream/beige - for dark backgrounds)
- `/public/logo-brown.svg` - Brown/orange variant (for light backgrounds) ✓ Currently used
- `/public/logo.png` - PNG version of logo

## Usage

### Favicon
Favicons use the orange/brown version for better visibility across different browser themes.
They are automatically configured in the metadata through `lib/seo.ts`.

### Logo
The brown/orange logo is used on the homepage for proper contrast on light backgrounds:
```tsx
<Image src="/logo-brown.svg" alt="Arya Stay logo" width={180} height={60} priority />
```

## Brand Colors

Based on the logo design:
- Primary: Orange/Terracotta (#D97642 or similar) - Used for main logo and favicon
- Secondary: Cream/Beige (#F5E6D3 or similar) - For dark mode or dark backgrounds
- Accent: Heart icon represents hospitality and care

## Design Principle

Always ensure proper contrast:
- Use brown/orange logo on light backgrounds
- Use cream/beige logo on dark backgrounds
- Favicon uses orange/brown for universal visibility

## Icon Meaning

The Arya Stay icon combines:
- A house/home shape (hospitality)
- A location pin (travel/destination)
- A heart (care and luxury experience)

This represents the brand's mission: "Luxury Living, Anywhere You Go"
