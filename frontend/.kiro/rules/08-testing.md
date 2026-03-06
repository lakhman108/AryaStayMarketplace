# Testing Strategy

## 24. TESTING STRATEGY (MANDATORY)

Testing stack:
- Unit tests → Vitest
- Component tests → React Testing Library
- E2E tests → Playwright

Coverage targets:
- Services → 80% minimum
- Hooks → 70% minimum
- Critical user flows → E2E required

Test files naming:
```
*.test.ts
*.test.tsx
```

Tests must run in CI before merge.

---

## Unit Testing Example

```typescript
// services/user.service.test.ts
import { describe, it, expect, vi } from 'vitest';
import { UserService } from './user.service';

describe('UserService', () => {
  it('should fetch user by id', async () => {
    const user = await UserService.getUser('123');
    expect(user).toBeDefined();
    expect(user.id).toBe('123');
  });
});
```

---

## Component Testing Example

```typescript
// components/button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from './button';

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

---

## E2E Testing Example

```typescript
// e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test('user can login', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name="email"]', 'user@example.com');
  await page.fill('[name="password"]', 'password');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
});
```
