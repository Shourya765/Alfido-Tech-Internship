# Security Notes

**Token storage.** The JWT is sent in an `httpOnly; SameSite; Secure(prod)` cookie. JavaScript cannot read it,
so an XSS bug cannot steal it. `localStorage` is readable by any script on the page and should be avoided for tokens.

**Common pitfalls and how this project handles them**
- Plain-text passwords -> bcrypt (cost 12), `select: false` on the password field.
- Hard-coded / weak JWT secret -> read from `.env`, long random value, never committed.
- Long-lived tokens -> `JWT_EXPIRES_IN=1d`; cookie maxAge matches.
- User enumeration -> identical "Invalid email or password" message for both failures.
- Brute force -> `express-rate-limit` on signup/login.
- CSRF (cookies are sent automatically) -> `SameSite` cookie + CORS limited to `CLIENT_URL` with credentials. For cross-site deployments add a CSRF token.
- Insecure transport -> `secure: true` cookie in production; serve over HTTPS.
- Missing authorization -> every task query is scoped by `user: req.user._id` (prevents accessing other users' data by guessing IDs).
- Mass assignment -> update controller whitelists allowed fields.
- Header/body abuse -> `helmet`, `express.json({ limit: '10kb' })`.
- Leaking internals -> stack traces only in development.
- Client-side route guards are UX only; the API middleware is the real protection.
