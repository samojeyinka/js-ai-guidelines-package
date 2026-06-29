# Node / Express Guidelines

## Project Structure
```
src/
  routes/          # Route definitions only — thin layer
  controllers/     # Request handling, input parsing, response shaping
  services/        # Business logic — framework-agnostic
  repositories/    # Database access — one per entity/domain
  middleware/      # Express middleware
  lib/             # Shared utilities (logger, http client, etc.)
```

## Routes & Controllers
- Keep route files thin — delegate immediately to a controller
- Controllers parse and validate the request, call a service, and shape the response
- Never put business logic or database calls directly in a route handler

## Request Validation
- Validate every incoming request body, query param, and route param
- Use Zod or Joi schemas; reject invalid requests with `400 Bad Request` before they reach the service
- Centralise validation in a reusable middleware or a base controller method

## Error Handling
- Use a single global error-handling middleware (`app.use((err, req, res, next) => {})`)
- Create typed error classes (`NotFoundError`, `ValidationError`, `UnauthorizedError`)
- Never let unhandled promise rejections crash the process — use `process.on('unhandledRejection')`
- Log the full error server-side; return a sanitised message to the client

## HTTP Responses
- Use correct status codes: `200` success, `201` created, `204` no content, `400` bad input,
  `401` unauthenticated, `403` forbidden, `404` not found, `422` unprocessable, `500` server error
- Always return JSON with a consistent envelope: `{ data, error, meta }`
- Include `Content-Type: application/json` on every JSON response

## Middleware
- Order matters: cors → helmet → body-parser → auth → routes → error handler
- Keep each middleware focused on a single responsibility
- Use `next(error)` to forward errors to the error-handling middleware — never `throw` inside async middleware without wrapping

## Database Access
- All queries live in repository classes/modules — services never import a database client directly
- Use parameterised queries or an ORM — never string-concatenated SQL
- Wrap multi-step operations in a transaction
- Use connection pooling; never create a new connection per request

## Logging
- Use a structured logger (Pino, Winston) — never `console.log` in production
- Log at the appropriate level: `debug` for dev noise, `info` for business events, `error` for failures
- Include a `requestId` in every log line for traceability
