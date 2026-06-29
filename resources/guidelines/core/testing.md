# Testing Guidelines

## Test Types
- **Unit tests**: pure functions and isolated logic — fast, no I/O
- **Integration tests**: routes, database queries, service interactions
- **E2E tests**: critical user journeys only (login, checkout, key flows)

## What to Test
- Test behaviour, not implementation — assert outcomes, not internal calls
- Cover happy path, edge cases, and error states for every public function
- Never assert on styles, class names, or DOM structure unless it is the feature

## React Testing
- Use React Testing Library — query by role, label, and accessible text
- Avoid `getByTestId` unless there is no semantic alternative
- Test user interactions (`userEvent.click`, `userEvent.type`) over direct state changes

## Naming
- Describe what the test proves: `it('returns 404 when user does not exist')`
- Group related tests with `describe` blocks matching the module or component name

## Mocking
- Mock at the boundary (HTTP client, database adapter) — not deep inside the implementation
- Restore all mocks after each test (`afterEach(() => jest.restoreAllMocks())`)
- Avoid over-mocking; too many mocks mean the test proves nothing

## Coverage
- Aim for > 80% line coverage as a floor, not a ceiling
- 100% coverage on critical paths (auth, payments, data mutations)
- Do not chase coverage numbers — one good assertion beats five superficial ones
