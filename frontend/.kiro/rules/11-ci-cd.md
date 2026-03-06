# CI/CD & Documentation

## 28. CI/CD RULES

All pull requests must pass CI before merge.

Pipeline steps:

1. Install dependencies
2. Type check
3. Lint
4. Run tests
5. Build project

Merge must be blocked if any step fails.

No direct merge to main branch.

---

## Example GitHub Actions Workflow

```yaml
name: CI

on:
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run type-check
      - run: npm run lint
      - run: npm run test
      - run: npm run build
```

---

## 29. DOCUMENTATION RULES

Every project must include:

- README.md
- ARCHITECTURE.md
- CONTRIBUTING.md

README must contain:

- project setup
- environment variables
- available scripts
- deployment steps

Architecture doc must describe:

- folder structure
- data flow
- major decisions

---

## 32. DOCUMENTATION RULES (UPDATED)

Do NOT create markdown files for every single prompt.

Only create documentation when:
- Explicitly requested by user
- Major feature is completed
- Architecture decision needs to be documented
- Setup instructions are needed

Allowed documentation files:
- README.md
- ARCHITECTURE.md
- CONTRIBUTING.md
- .kiro/progress.md
- .kiro/setup.md
- .kiro/rulebook.txt
- .kiro/learn-from-past-mistakes.md

FORBIDDEN:
- Creating SETUP.md for every feature
- Creating GUIDE.md for every implementation
- Creating INSTRUCTIONS.md for every change
- Documenting every single step

Code should be self-documenting through:
- Clear naming
- TypeScript types
- JSDoc comments where needed
- Proper folder structure
