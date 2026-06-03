# Prime Bond Estates

A modern rebuild of the Prime Bond Estates website — **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · Supabase**.

It includes the full public marketing site (home, properties, property detail, about, services, blog, careers, contact) and a real, authenticated **admin dashboard** with persistent data: property CRUD, plus views for inquiries, clients, blog posts and newsletter subscribers. The contact, property-enquiry and newsletter forms all persist to Supabase.

---

## 1. Prerequisites

- Node.js 20.9+ (you have v24 ✓)
- A free [Supabase](https://supabase.com) account

## 2. Create your Supabase project

1. Go to [app.supabase.com](https://app.supabase.com) → **New project**. Pick a name and a strong database password; wait ~1 min for it to provision.
2. **Create the database tables + seed data:** open **SQL Editor → New query**, paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**. This creates every table, the security policies, and the seed content (6 properties, blog posts, demo clients/inquiries/subscribers).
3. **Create the admin user:** go to **Authentication → Users → Add user → Create new user**. Enter an email + password (e.g. `admin@primebond.com`). Tick **Auto Confirm User** so it can log in immediately. This email/password is what you'll use at `/admin/login`.

## 3. Wire up environment variables

In Supabase, go to **Project Settings → API** and copy:

- **Project URL**
- **`anon` / public API key**

Then edit `.env.local` in this folder:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

## 4. Run it

```bash
npm install   # already done if you scaffolded here
npm run dev
```

Open <http://localhost:3000>. The admin portal is at <http://localhost:3000/admin/login>.

> Before you add real Supabase credentials the site still runs, but property/blog
> lists show "connect your database" placeholders and login won't work.

---

## How it's structured

| Path | What it is |
| --- | --- |
| `app/(site)/**` | Public pages, wrapped by the navbar/footer/WhatsApp layout |
| `app/admin/login` | Admin sign-in (no sidebar) |
| `app/admin/(panel)/**` | Authenticated dashboard pages (sidebar layout, guarded) |
| `lib/supabase/*` | Browser + server Supabase clients, session refresh |
| `lib/queries.ts` | Read helpers used by Server Components (fail-soft) |
| `lib/actions.ts` | Server Actions: form submissions, property CRUD, auth |
| `lib/content.ts` | Static marketing copy (services, team, testimonials, etc.) |
| `proxy.ts` | Next.js 16 middleware replacement — refreshes session, guards `/admin` |
| `supabase/schema.sql` | Database schema, RLS policies, and seed data |

**Security model (Row Level Security):** anyone can read properties/blog and submit
the public forms; only an authenticated admin can read inquiries/clients/subscribers
or create/delete properties.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In [Vercel](https://vercel.com) → **Add New → Project**, import the repo.
3. Add the two environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) under **Settings → Environment Variables**.
4. Deploy. (Supabase is already in the cloud, so no extra database setup is needed.)

## Notes

- Property images for newly-added properties use a default Unsplash placeholder; you can extend the admin form to upload to Supabase Storage later.
- "Apply Now" (careers) and "Read More" (blog) record/lead to lightweight stubs, matching the original site's scope.
- Change the admin password anytime from the Supabase **Authentication** dashboard.
