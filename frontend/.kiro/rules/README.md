# Frontend Rules

This directory contains modular frontend development rules split by topic for easier reference and maintenance.

## Files Overview

| File | Description |
|------|-------------|
| `01-core-principles.md` | Setup, ESLint, Prettier, Husky, SOLID principles, NO PATCHWORK rule |
| `02-ui-components.md` | shadcn/ui, Tailwind, fonts, component architecture |
| `03-state-management.md` | TanStack Query, Zustand, React Hook Form, state patterns |
| `04-api-patterns.md` | API client, GraphQL, Next.js proxy, codegen workflow |
| `05-seo-metadata.md` | SEO rules, metadata API, robots, sitemap |
| `06-environment-secrets.md` | Environment variables, Zod validation, secrets management |
| `07-error-handling.md` | Error boundaries, logging, structured errors |
| `08-testing.md` | Vitest, React Testing Library, Playwright, coverage targets |
| `09-security.md` | Security headers, authentication, input sanitization |
| `10-performance.md` | Performance budget, image optimization, lazy loading |
| `11-ci-cd.md` | CI/CD pipeline, documentation standards |
| `12-final-rules.md` | Summary of all critical rules |

## How to Use

### For AI Assistants:
- Load `01-core-principles.md` for every session (contains NO PATCHWORK rule)
- Load specific files only when working on related features
- Reference `12-final-rules.md` for quick rule checks

### For Developers:
- Read `01-core-principles.md` first
- Reference specific files as needed
- Follow `12-final-rules.md` checklist before commits

## Quick Reference

**State Management:**
- Server state → TanStack Query
- Global state → Zustand
- Forms → React Hook Form

**API Calls:**
- Always use Next.js proxy (no direct backend calls)
- GraphQL → use codegen with TypedDocumentNode
- REST → use api-client.ts

**Critical Rules:**
1. NO PATCHWORK
2. NO CONSOLE LOGS
3. NO HARDCODING
4. NO REDUX
5. NO CONTEXT API for global state
6. NO DIRECT BACKEND CALLS
7. VERIFY BEFORE IMPLEMENTING
8. ASK WHEN UNCERTAIN

## Original Source

These rules were split from `rulebook.txt` for better organization and maintainability.
The original file is kept for comparison purposes.
