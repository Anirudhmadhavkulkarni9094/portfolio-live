# itsanirudh.com portfolio

Next.js portfolio for Anirudh Kulkarni.

## Local setup

```bash
npm install
npm run dev
```

## Environment variables

- `NEXT_PUBLIC_SITE_URL` ? canonical origin; defaults to `https://itsanirudh.com`. Set to a local URL only for local metadata previews.
- `EMAIL_ID` ? Gmail account used by Nodemailer to send enquiries.
- `EMAIL_PASS` ? Gmail app password for that account.
- `CONTACT_EMAIL` ? optional destination inbox; defaults to the existing working address `anirudh.kulkarni.dev@gmail.com`. Update only after the new business mailbox is configured.
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` ? existing blog integration credentials.

The enquiry API validates all fields, escapes email content, includes a honeypot, and applies an in-memory per-instance rate limit (5 requests per minute per IP). For multi-instance production enforcement, configure Vercel Firewall or a shared rate-limit store. The API sends only to the configured inbox and does not send an automated confirmation.

## Verify and build

```bash
npm run typecheck
npm run lint
npm run build
```

## Vercel and domain

Import this repository into Vercel, add the environment variables above, and set `NEXT_PUBLIC_SITE_URL` to `https://itsanirudh.com`. Add the custom domain in Vercel and configure DNS using the values Vercel provides. Existing blog URLs remain at `/blogs` and `/blogs/[slug]`; the new public routes are `/services`, `/about`, `/pricing`, and `/work/[slug]`.
