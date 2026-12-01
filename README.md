# VibeRaven Supabase Starter

A Next.js app that reads a sample table from Supabase, with an advisory repository check and a local PostgreSQL race demo.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fohad6k%2Fviberaven-supabase-starter)

## Run locally

Use Node.js 24. Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000). The app shows connection instructions until Supabase is configured.

## Connect Supabase

1. Create or choose a Supabase project and apply [the starter migration](supabase/migrations/20261201000000_starter_notes.sql) in the SQL Editor.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the Supabase **Connect** dialog. Use the publishable key. The starter grants read-only access to sample notes.
3. Restart the dev server. On Vercel, set the same two variables in **Settings → Environment Variables** and redeploy.

## Check migration changes

The GitHub workflows and agent instructions were generated with `npx -y viberaven@1.20.0 init --github`. Install [VibeRaven PR Check](https://github.com/apps/viberaven-pr-check) on your copy to see the generated check on pull requests. The **Advisory source check** job also runs without the App. It reads source and reports findings in the job log.

Run `npm run check` locally for the source-only report.

## Reproduce the demo

`npm run demo:race` tests a synthetic booking rule against two overlapping inserts. Expect a `broken` verdict and exit code 1. The default-branch **Verify the booking fixture** job asserts that result and shows it in the job summary.

The fixture lives under [demo/capacity](demo/capacity). Apply only the SQL in the root `supabase/migrations` directory to your Supabase project.
