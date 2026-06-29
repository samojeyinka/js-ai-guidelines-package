# Next.js Guidelines

## App Router
- Use the App Router (`/app`) for all new projects — Pages Router is legacy
- Co-locate page-specific components inside the route segment folder
- Use `layout.tsx` for shared UI; `loading.tsx` for streaming skeletons; `error.tsx` for boundaries
- Avoid deeply nested route groups — keep the folder structure readable

## Server vs Client Components
- Default to Server Components — they render on the server and ship zero JS to the client
- Add `'use client'` only when you need browser APIs, event handlers, or React hooks
- Push `'use client'` as far down the component tree as possible (leaf nodes, not layouts)
- Never import a Client Component directly into a Server Component's render tree unless wrapped

## Data Fetching
- Fetch data in Server Components using `async/await` directly — no `useEffect` for initial data
- Use `fetch` with Next.js cache options (`{ cache: 'force-cache' }`, `{ next: { revalidate: 60 } }`)
- Use React Query / SWR on the client for user-specific, real-time, or mutation-heavy data
- Co-locate data fetching with the component that needs it — avoid prop drilling fetched data

## Server Actions
- Use Server Actions for form mutations (`'use server'` directive)
- Always validate input with Zod inside the action before touching the database
- Return typed results (`{ success: true, data }` or `{ success: false, error }`)
- Revalidate affected cache with `revalidatePath` or `revalidateTag` after mutations

## Routing & Navigation
- Use `<Link>` for all internal navigation — never `<a href>`
- Use `useRouter().push()` for programmatic navigation inside Client Components
- Prefer `redirect()` from `next/navigation` inside Server Components and Server Actions

## Performance
- Use `next/image` for all images — it handles lazy loading, sizing, and format optimisation
- Use `next/font` to load fonts — eliminates layout shift and external font requests
- Enable Partial Prerendering (PPR) for pages that mix static and dynamic content
- Analyse your bundle with `@next/bundle-analyzer` before shipping significant changes
