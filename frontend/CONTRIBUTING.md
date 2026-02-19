# Contributing Guidelines

## Getting Started
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Set up environment variables: `cp .env.example .env.local`.
4. Start dev server: `npm run dev`.

## Code Standards
- **Naming**: Use PascalCase for components and camelCase for logic.
- **Rules**: Follow the rules defined in `rulebook/frontendrulebook.txt`.
- **Formatting**: Run `npm run lint` before committing.

## Branching Logic
- Never merge directly into `main`.
- Create a feature branch: `feature/your-feature-name`.
- Submit a Pull Request for review.

## Commit Messages
- Follow conventional commits (e.g., `feat: add login page`, `fix: header overlap`).
