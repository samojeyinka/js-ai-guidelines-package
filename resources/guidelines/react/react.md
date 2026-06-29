# React Guidelines

## Component Design
- One component per file; file name matches the component name (`UserCard.tsx`)
- Keep components small — if JSX exceeds ~80 lines, extract sub-components
- Prefer function components with hooks over class components
- Accept `children` and spread rest props for composable wrappers

## Props
- Define prop types with TypeScript interfaces (`interface UserCardProps {}`)
- Destructure props at the top of the function body
- Provide sensible defaults via default parameter values, not `props.x || default`
- Avoid prop drilling deeper than 2 levels — use context or a state manager instead

## Hooks
- Extract repeated stateful logic into custom hooks (`useAuth`, `useCart`)
- Every hook name starts with `use`
- Do not call hooks inside conditions or loops — follow the Rules of Hooks
- Keep `useEffect` dependencies honest; lint with `eslint-plugin-react-hooks`

## State Management
- Local UI state: `useState` / `useReducer`
- Server state (async data): React Query / SWR — do not store server data in Redux
- Global client state: Zustand or Redux Toolkit — avoid Context for high-frequency updates

## Performance
- Memoize expensive computations with `useMemo`; wrap stable callbacks with `useCallback`
- Use `React.memo` on components that receive the same props frequently
- Lazy-load heavy components with `React.lazy` and `Suspense`
- Profile before optimising — do not add `memo` everywhere pre-emptively

## Accessibility
- All interactive elements must be keyboard-accessible and have an ARIA label if unlabelled
- Use semantic HTML (`<button>`, `<nav>`, `<main>`) over generic `<div>`
- Test with a screen reader or `axe-core` before shipping UI changes
