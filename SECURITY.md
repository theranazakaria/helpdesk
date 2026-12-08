# Security checklist (short version)

Built into the app: HTTPS + HSTS, strict Content-Security-Policy, no inline scripts, salted scrypt password hashes,
8+ character passwords with a letter and a number, sessions that end after 12 hours or when a password changes,
HttpOnly + Secure + SameSite=Strict cookies, same-site request check, sign-in lockout (5 tries / 15 minutes),
role + team scoping on every request, parameterised SQL, Row Level Security on every table, photo type/size checks,
activity log, noindex on the private app.

You still need to do (see the full guide in the chat document):
1. Turn on 2-step verification on GitHub, Vercel and Supabase. Keep the repository Private.
2. Use long random values for AUTH_SECRET and strong passwords for SUPERADMIN_PASS and the database. Never put them in GitHub.
3. Change the super admin password after the first sign-in. Disable accounts of people who leave.
4. In Vercel: Settings > Deployment Protection (Standard), Firewall > turn on Bot Protection / Attack Challenge Mode if attacked, mark secrets as Sensitive.
5. In Supabase: keep Row Level Security on, never share the service_role key, enable backups where available.
6. Every month: run `npm audit`, redeploy to pick up fixes, download CSV backups from Reports.
