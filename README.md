# Fieldwork | Event Booking App (Next.js + Supabase)

Publish a workshop calendar, show how many seats are left, and let guests book a spot. Fieldwork includes a featured workshop, availability filters, a responsive catalog with light and dark themes, and a working demo with no database setup.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fohad6k%2Fviberaven-supabase-starter)

![Fieldwork workshop catalog](starter-preview.png)

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Leave the Supabase variables empty to start in demo mode. The demo starts with four sample workshops. Demo seats and confirmations are scoped to the current browser, and booking asks for no contact details.

## Connect Supabase

1. Create a Supabase project. In the SQL Editor, apply the files in [supabase/migrations](supabase/migrations) in filename order. If you already ran the original starter, apply just the newer workshop migration. Run [supabase/seed.sql](supabase/seed.sql) for the sample catalog, or add your own rows to `public.events`.
2. Copy [.env.example](.env.example) to `.env.local`. Set the following variables from your project’s **Connect** and **API Keys** settings.

   | Variable | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | The Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The publishable key used for catalog reads |
   | `SUPABASE_SECRET_KEY` | A Supabase secret key used only by the Next.js booking route. Keep it server-side. |

3. Restart the dev server. On Vercel, add the three variables in **Settings → Environment Variables**, then redeploy. Leave all three unset for a demo deployment.

RLS allows public reads of published workshops. Guest email addresses and reservations stay in the `workshop_bookings` table, which guests cannot query, and can be viewed by the organizer in Supabase. The app confirms in the browser and collects the email for the organizer. It does not send confirmation email or take payments.

## Make it yours

- Add or edit workshops in Supabase. Set `published` to show an event and `featured` to place it at the top of the catalog. Set `capacity` and its starting `seats_remaining` when creating the event.
- Update the example catalog and display time zone in [lib/events.js](lib/events.js). Set the time zone before adding your own seed data.
- Change the wordmark, introduction and artwork mapping in [app/catalog.js](app/catalog.js). Replace the sample photos in [public/workshops](public/workshops) and change colors in [app/style.css](app/style.css). The sample photography was generated for this template.

## Why booking needs a race check

If two requests read the last open seat before either writes a booking, both can think they got it. VibeRaven explored 60 bounded orders for two requests across three PostgreSQL isolation levels.

| Implementation | Orders that broke the capacity rule |
| --- | ---: |
| Naive check-then-insert fixture | **24 of 60** |
| Demo fixture with a per-event write lock | **0 of 60** |
| Shipped `book_workshop` function, using the app migrations | **0 of 60** |

`book_workshop` locks the event row with `SELECT … FOR UPDATE`, checks availability under the lock, and decrements inventory and records the booking in one transaction. A retry with the same request ID returns the existing confirmation. The PR job **VibeRaven booking capacity** gates the current demo migrations. **Starter checks** also runs the original migration on its own as a control and verifies the shipped workshop function.

```sh
npm run demo:race        # current demo migrations: 0 broken orders, exit 0
npm run demo:race:fixed  # shipped migration: 0 broken orders, exit 0
```

Both commands run against an isolated local database. The fixture under [demo/capacity](demo/capacity) is for the race check. Apply only the root `supabase/migrations` files to your project.

## VibeRaven PR Check

The GitHub workflows and agent instructions were generated with `npx -y viberaven@1.20.0 init --github`. Install [VibeRaven PR Check](https://github.com/apps/viberaven-pr-check) on your repository to get the generated check on pull requests. **Starter checks** also includes the advisory source check. Run `npm run check` locally for the same source-only report.
