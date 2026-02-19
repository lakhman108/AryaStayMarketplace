# Architecture - Arya Stay Marketplace

## Overview
This is a modern Next.js 15 application built with Turbopack, Tailwind CSS v4, and Shadcn UI. It follows the Next.js App Router architecture.

## Folder Structure
- `src/app`: Page components and global layouts.
- `src/components`: Reusable UI components.
  - `ui`: Base Shadcn UI components.
  - `layouts`: Page-level layout components.
  - `shared`: Common components used across the app.
  - `forms`: Specialized form components.
- `src/lib`: Core logic, helpers, and singleton clients.
  - `api-client.ts`: Centralized fetch wrapper.
  - `seo.ts`: Metadata generation helper.
  - `env.ts`: Zod-validated environment variables.
- `src/services`: Business logic and data fetching logic (services).
- `src/hooks`: Custom React hooks.
- `src/types`: TypeScript interfaces and types.

## Data Flow
`Components` → `Hooks` → `Services` → `API Client` → `Backend API`

## Design System
- **Framework**: Tailwind CSS v4
- **Font**: Nunito (Primary)
- **Colors**: Custom brand palette (Brown/Cream/Orange) defined in `globals.css`.

## Core Guidelines
- Use Server Components by default.
- Centralized error handling via `error.tsx` and `not-found.tsx`.
- Mandatory SEO metadata on every page.
- Runtime environment variable validation.
