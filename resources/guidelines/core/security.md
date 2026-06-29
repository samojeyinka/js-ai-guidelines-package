# Security Guidelines

## Input Validation
- Validate and sanitise all user input at the boundary (API route, form handler)
- Use a schema validation library (Zod, Yup, Joi) — never hand-roll validation
- Reject unknown fields with strict schemas; do not pass raw `req.body` to the database

## Authentication & Secrets
- Never log tokens, passwords, or PII — audit log statements before committing
- Store secrets in environment variables, never in source code or config files committed to git
- Use short-lived JWTs; implement refresh token rotation
- Hash passwords with `bcrypt` or `argon2` — never `md5`, `sha1`, or plain storage

## OWASP Top 10 Awareness
- **SQL/NoSQL injection**: use parameterised queries or ORM methods, never string concatenation
- **XSS**: escape all user-supplied values rendered in HTML; use Content-Security-Policy headers
- **CSRF**: use `sameSite=Strict` cookies or a CSRF token for state-mutating requests
- **Sensitive data exposure**: use HTTPS everywhere; do not return internal stack traces to clients

## Dependencies
- Run `npm audit` regularly and fix high/critical vulnerabilities promptly
- Pin exact versions in production (`package-lock.json` must be committed)
- Review changelogs before upgrading major versions of security-sensitive packages

## Rate Limiting
- Apply rate limiting to all authentication and sensitive endpoints
- Return `429 Too Many Requests` with a `Retry-After` header
