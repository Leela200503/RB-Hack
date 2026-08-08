This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Environment & Deployment Notes

This project requires a few environment variables for local development and when deploying (Vercel, Netlify, etc.). Copy `.env.example` to `.env` for local development and fill the values.

Required environment variables

- `DATABASE_URL` — e.g. `file:./dev.db` for local SQLite or a production database URL.
- `NEXTAUTH_SECRET` — a random secret used by NextAuth (keep private).
- `NEXTAUTH_URL` — your app URL, e.g. `http://localhost:3000` for local dev.
- `STRIPE_SECRET_KEY` — your Stripe secret key (kept private). Add to Vercel as an Environment Variable.
- `STRIPE_WEBHOOK_SECRET` — the Stripe webhook signing secret for verifying webhooks.
- `STRIPE_PRICE_PRO_ID` — the Stripe Price ID for your Pro subscription.

Vercel build settings

- Build command: `npm run build` (this runs `prisma generate && next build`).
- Output directory: automatic (Next.js app).
- Ensure the environment variables above are set in Vercel for both Preview and Production.

Notes

- The app lazily initializes the Stripe client at request time to avoid build-time failures when `STRIPE_SECRET_KEY` is missing. If Stripe is not configured, API routes will return a 500 with an explanatory message.
- The build runs `prisma generate` automatically (see `package.json`) so the Prisma client is generated during CI/deploy.

Local quick start

```bash
cp .env.example .env
# fill the values in .env
npm install --legacy-peer-deps
npm run dev
```

If you want me to also create a small `VERCEL.md` with step-by-step screenshots or update the Vercel project for you, tell me which Vercel team/project to use and I can outline the exact steps to finish the deployment.
