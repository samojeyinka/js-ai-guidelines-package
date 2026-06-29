# Architecture Guidelines

## Project Structure
- Organise by feature/domain, not by file type (`/features/auth/`, `/features/cart/`)
- Keep shared utilities in `/lib` or `/utils`; shared UI in `/components`
- Co-locate tests next to the files they test (`Button.tsx` → `Button.test.tsx`)

## Module Boundaries
- Avoid circular imports — use dependency injection or shared context instead
- Index barrel files (`index.ts`) are fine for public APIs; do not re-export internals
- Keep third-party imports at the top, separated from local imports by a blank line

## Naming Conventions
- Files: `kebab-case.ts` for utilities, `PascalCase.tsx` for React components
- Variables and functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Types and interfaces: `PascalCase`, prefix interfaces with `I` only if it adds clarity

## Async Patterns
- Prefer `async/await` over raw `.then()` chains
- Always handle errors with `try/catch` or `.catch()` — never swallow them silently
- Use `Promise.all` for independent parallel operations

## Environment Configuration
- All environment variables go through a single validated config module
- Never access `process.env` directly in feature code
- Provide a `.env.example` with every variable documented
