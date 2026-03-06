# State Management

## 30. STATE MANAGEMENT RULES (MANDATORY)

State management must follow proper hierarchy and patterns.

### State Types:

1. **Server State** → TanStack Query (React Query)
2. **Global Client State** → Zustand
3. **Local Component State** → useState
4. **Form State** → React Hook Form
5. **URL State** → Next.js searchParams

### Rules:

- NEVER use Redux (outdated, too complex)
- NEVER use Context API for global state (performance issues)
- Server state MUST use TanStack Query
- Global client state MUST use Zustand
- Keep state as local as possible

---

## Server State (TanStack Query)

Use for:
- API data fetching
- Caching
- Background refetching
- Optimistic updates

**Example:**
```typescript
// hooks/use-user.ts
export const useUser = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: () => UserService.getMe(),
  });
};
```

---

## Global Client State (Zustand)

Use for:
- Theme preferences
- UI state (sidebar open/closed)
- User preferences
- Shopping cart
- Temporary app-wide state

**Example:**
```typescript
// stores/use-theme-store.ts
import { create } from 'zustand';

interface ThemeStore {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'light',
  setTheme: (theme) => set({ theme }),
}));
```

---

## Local Component State (useState)

Use for:
- Form inputs (non-complex forms)
- Toggle states
- Modal open/closed
- Component-specific UI state

---

## Form State (React Hook Form)

Use for:
- All forms with validation
- Multi-step forms
- Complex form logic

**Example:**
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const form = useForm({
  resolver: zodResolver(loginSchema),
});
```

---

## URL State (searchParams)

Use for:
- Filters
- Pagination
- Tabs
- Shareable state

**Example:**
```typescript
const searchParams = useSearchParams();
const page = searchParams.get('page') || '1';
```

---

## State Management Anti-Patterns (FORBIDDEN)

- Using Context API for global state
- Using Redux
- Prop drilling more than 2 levels
- Storing server data in local state
- Duplicating state across components

---

## Proper State Flow

```
Server Data → TanStack Query → Component
Global State → Zustand → Component
Local State → useState → Component
Form State → React Hook Form → Component
URL State → searchParams → Component
```

---

## State Persistence

For persistent state use:
- Zustand persist middleware
- localStorage (only for non-sensitive data)
- Cookies (for auth tokens via HttpOnly)

**Example:**
```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const usePreferencesStore = create(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'preferences-storage',
    }
  )
);
```
