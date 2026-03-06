# UI Components & Styling

## 10. shadcn/ui Setup

Install shadcn/ui:
```bash
npx shadcn@latest init
```

Choose:
- TypeScript → Yes
- Tailwind → Yes
- App router → Yes
- Components folder → /components/ui
- CSS variables → Yes

Install base components:

```bash
npx shadcn@latest add button input form card dialog dropdown-menu toast avatar sheet tabs table badge alert
```

### shadcn Rules

- Always prefer shadcn components over raw HTML.
- Avoid writing custom UI unless required.
- Reuse components before creating new ones.
- Extend components instead of rewriting.

**Bad:**
```tsx
<button className="px-4 py-2 bg-blue-500">Login</button>
```

**Good:**
```tsx
<Button>Login</Button>
```

---

## 11. Font & Theme Rules

### Global font (MANDATORY)
Use Inter font globally.

In `layout.tsx`:

```typescript
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

<body className={inter.className}>
```

No other font unless explicitly required.

### Theme consistency

- Use Tailwind theme tokens only.
- No random colors.
- No inline styling.
- All components must follow the same design system.

Allowed color usage:
- primary
- secondary
- muted
- destructive
- accent
- background
- foreground

---

## 12. Component Design Rules

### Component-first architecture
Always prefer components over raw code.

Before writing new code ask:
- Can this be a reusable component?
- Does a shadcn component already exist?
- Can we extend an existing component?

### Component size rules

If bigger → split.

### Folder structure

```
components/
├── ui/          → shadcn components
├── shared/      → reusable components
├── forms/
└── layouts/
```

---

## 16. Performance Rules

Always:
- Lazy load heavy components
- Use dynamic imports when needed
- Avoid unnecessary re-renders
- Use server components where possible

---

## 17. Accessibility Rules

All components must:
- Support keyboard navigation
- Use semantic HTML
- Include aria labels when needed
