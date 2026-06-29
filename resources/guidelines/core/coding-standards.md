# Coding Standards

## TypeScript
- Enable `strict: true` in `tsconfig.json` — no exceptions
- Avoid `any`; use `unknown` when the type is genuinely unknown, then narrow it
- Prefer explicit return types on public functions and exported components
- Use `type` for unions/intersections, `interface` for object shapes that may be extended

## Functions
- Keep functions small and single-purpose (< 30 lines is a good target)
- Prefer pure functions — the same input always returns the same output
- Use default parameters instead of `|| fallback` patterns
- Avoid boolean parameters; split into two clearly named functions if needed

## Immutability
- Treat all data as immutable by default — use spread, `map`, `filter`, `reduce`
- Never mutate function arguments
- Use `const` for everything that does not need reassignment

## Comments
- Write comments for *why*, not *what* — the code already shows what
- Document non-obvious business rules and external constraints
- Remove dead code; do not leave it commented out

## Error Handling
- Use custom error classes for domain errors (`class NotFoundError extends Error {}`)
- Always include a meaningful `message` and relevant context in errors
- Surface errors at the boundary (API response, UI state) — not buried in utilities
