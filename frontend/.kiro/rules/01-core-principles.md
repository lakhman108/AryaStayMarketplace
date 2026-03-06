# Core Principles & Setup

## Purpose

Writing code is not only about implementing features. It is about maintaining a structured, consistent, and readable codebase.

Common problems when pushing code:
- Extra spaces and inconsistent formatting
- Different quote styles
- Inconsistent file naming
- Accidental console logs in production
- Unnecessary diffs in version control

Tools used to solve this:
- ESLint → coding standards
- Prettier → consistent formatting
- Husky → Git hooks automation
- Lint-Staged → run checks only on staged files

Goal: enforce clean and consistent team workflow.

---

## 1. Create Next.js + TypeScript Project

```bash
npx create-next-app@latest [your-app-name]
cd [your-app-name]
```

During setup choose default options.
Next.js automatically installs:
- ESLint
- TypeScript
- Required configs

---

## 2. Install Required Dependencies

```bash
npm install --save-dev prettier lint-staged eslint-plugin-check-file eslint-config-prettier
```

### Tool purposes

Already installed by Next.js:
- eslint
- eslint-config-next
- @eslint/eslintrc

Purpose:
- eslint → detect errors and enforce coding standards
- eslint-config-next → Next.js best practices
- @eslint/eslintrc → supports flat config system

---

## 3. ESLint Configuration

Modify `eslint.config.mjs`:

```javascript
import { FlatCompat } from '@eslint/eslintrc';
import checkFile from 'eslint-plugin-check-file';

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

const eslintConfig = [
  ...compat.extends(
    'next/core-web-vitals',
    'next/typescript',
    'prettier'
  ),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts'
    ],
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      'no-console': 'error',
      'react/no-array-index-key': "error",
      'no-debugger': 'error',
      'check-file/filename-naming-convention': [
        'error',
        { '**/*.{js,jsx,ts,tsx}': 'KEBAB_CASE' },
        { ignoreMiddleExtensions: true }
      ],
    },
  },
];

export default eslintConfig;
```

### Enforced rules
- No console logs
- No debugger statements
- No array index as React key
- Enforce kebab-case filenames

---

## 4. Prettier Setup

Create `.prettierrc`:

```json
{
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "semi": true
}
```

Create `.prettierignore`:

```
build
coverage
*.yml
*.yaml
```

Ignored by default:
- .git
- .svn
- .hg
- node_modules

---

## 5. Husky Setup

Install Husky:
```bash
npm install --save-dev husky
npx husky init
```

Creates `.husky/` folder.

### Pre-Commit Hook

Edit `.husky/pre-commit`:
```bash
npx lint-staged
```

Runs:
- Prettier
- ESLint
- Tests (if present)

Blocks commit if checks fail.

### Pre-Push Hook

Create `.husky/pre-push`:
```bash
npm run build
```

Blocks push if build fails.
Requires remote Git repository.

---

## 6. Lint-Staged Setup

Add to `package.json`:

```json
"lint-staged": {
  "*.{js,jsx,ts,tsx}": [
    "prettier --write",
    "eslint",
    "npm test"
  ]
}
```

Behavior:
- Format staged files
- Run ESLint
- Run tests (optional)
- Prevent bad commits

---

## 7. Next.js ESLint Config

Edit `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    dirs: ['*/'],
  },
};

export default nextConfig;
```

Ensures ESLint runs across entire project.

---

## 8. Final package.json

```json
{
  "name": "my-app",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build --turbopack",
    "start": "next start",
    "lint": "eslint",
    "prepare": "husky"
  },
  "dependencies": {
    "next": "15.5.2",
    "react": "19.1.0",
    "react-dom": "19.1.0"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "15.5.2",
    "eslint-config-prettier": "^10.1.8",
    "eslint-plugin-check-file": "^3.3.0",
    "husky": "^9.1.7",
    "lint-staged": "^16.1.5",
    "prettier": "^3.6.2",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

---

## 9. Workflow Summary

This setup ensures:
- Enforced code standards
- No console logs in production
- Consistent file naming
- Automatic formatting
- Build validation before push
- Faster commits using lint-staged

---

## 13. Coding Principles (MANDATORY)

### SOLID Principles

Must follow:
- Single Responsibility
- Open/Closed
- Liskov Substitution
- Interface Segregation
- Dependency Inversion

### DRY (Do Not Repeat Yourself)

Never duplicate logic.
If code is reused twice → extract helper / hook / component.

### Avoid Hardcoding

**Bad:**
```typescript
const API_URL = "http://localhost:4000"
```

**Good:**
```typescript
process.env.NEXT_PUBLIC_API_URL
```

Hardcoding allowed only when absolutely required.

### No Overengineering

Avoid:
- unnecessary abstraction
- unnecessary patterns
- premature optimization

Write simple and readable code.

### Keep Code Lightweight

Prefer:
- simple functions
- small components
- clear naming

Avoid:
- deep nesting
- huge files
- complicated patterns

---

## 14. Business Logic Rules

Business logic must:
- Live in services layer
- Never inside UI components
- Never inside GraphQL resolvers directly

**Frontend:**
```
components → hooks → services → API
```

**Backend:**
```
resolvers → services → repositories → database
```

---

## 15. Naming Conventions

Examples:
- `user-card.tsx`
- `use-auth.ts`
- `booking-service.ts`

---

## 18. Git Workflow Rules

Before commit:
- ESLint passes
- Prettier passes
- Build passes
- No direct push to main branch.

---

## 19. Design Philosophy

Project must be:
- Lightweight
- Robust
- Scalable
- Maintainable
- Component-driven
- Type-safe

---

## FINAL TEAM MINDSET

Always prioritise:
- Simplicity
- Reusability
- Consistency
- Maintainability
- Readability

---

## 31. NO PATCHWORK RULE (CRITICAL)

This is a CRITICAL rule that must be followed at all times.

### Definition of Patchwork:
- Quick fixes without understanding root cause
- Implementing solutions without verification
- Guessing package versions
- Copy-pasting code without understanding
- Adding workarounds instead of proper solutions

### Examples of Patchwork (FORBIDDEN):

1. Recommending packages without checking if they exist
2. Adding CORS headers as a fix instead of using Next.js proxy
3. Using setTimeout to "fix" race conditions
4. Adding try-catch everywhere without proper error handling
5. Hardcoding values to make things work
6. Disabling TypeScript errors instead of fixing them
7. Using `any` type everywhere
8. Skipping validation to make things work faster

### Proper Approach (REQUIRED):

1. Understand the root cause
2. Research the proper solution
3. Verify package versions exist
4. Check official documentation
5. Implement industrial-standard solution
6. Test thoroughly
7. Document the decision

### When Uncertain:

- ASK first before implementing
- Research official documentation
- Check npm registry for package versions
- Look for industry-standard patterns
- Verify compatibility

### Red Flags (Stop and Ask):

- "Let me try this quick fix"
- "This might work"
- "I'll add this workaround for now"
- "We can fix this properly later"
- "Just disable this error"

### Correct Mindset:

- "What is the root cause?"
- "What is the industry-standard solution?"
- "Does this package version exist?"
- "Is this production-ready?"
- "Will this scale?"
