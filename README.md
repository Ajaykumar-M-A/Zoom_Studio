# Zoom Studio

The GitHub repository is [Zoom_Studio](https://github.com/Ajaykumar-M-A/Zoom_Studio). Open the cloned folder directly in VS Code so Source Control stays scoped to this project.

Next.js App Router, React, styled-components, GSAP, Supabase and Sharp. Node.js handles image processing. The browser sends large files directly to a private Storage bucket. Only small JSON requests reach Vercel for photo processing. The public gallery uses server-rendered HTML, responsive WebP files and on-demand cache invalidation.

## 1. Run the preview

Install Node.js 24 LTS and npm. To start from a fresh checkout, run the following commands.

```sh
git clone https://github.com/Ajaykumar-M-A/Zoom_Studio.git
cd Zoom_Studio
npm ci
npm run dev
```

Open [the portfolio](http://localhost:3000) and [studio sign-in](http://localhost:3000/admin). With both Supabase public variables absent the site shows a read-only preview. Sign-in and enquiries are disabled. The preview uses resized copies from this workspace and an [Unsplash portrait placeholder](https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200). The originals stay in the local `photos` folder, outside the web root and deployment. Use `npm run preview:photos` to rebuild those derivatives when the original files are present.

## 2. Create and secure the database

1. In [Supabase](https://supabase.com/dashboard) create a project, choose a nearby region and save the database password securely. Enable the email/password provider. Disable public signups if only the photographer needs access.
2. Open SQL Editor in a fresh project. Run [001_tables.sql](supabase/migrations/001_tables.sql), [002_access.sql](supabase/migrations/002_access.sql) and [003_limits.sql](supabase/migrations/003_limits.sql) once, in order. With the Supabase CLI you can instead link the project and run `supabase db push`.
3. Check Storage for private `masters` and public `public-photos`. Keep client writes disabled. Set the project upload limit to at least 30 MiB. The bucket restrictions are set by migration 002. See [Storage access controls](https://supabase.com/docs/guides/storage/security/access-control).
4. In Authentication → Users create a user with a strong password and confirm the email. In SQL Editor replace the example address below with that same email and run the query. Verify it returns the intended row.

```sql
insert into public.admins(user_id,email)
select id, lower(email) from auth.users
where lower(email)=lower('photographer@example.com') and email_confirmed_at is not null
on conflict(user_id) do update set email=excluded.email
returning user_id,email;
```

The user ID and confirmed email must both match. Delete the allow-list row to remove access. Next.js 16 uses `proxy.ts` for middleware. The page, mutations and SQL policies check authorization independently. Only the access token is retained in an HTTP-only cookie and the session ends at the Supabase JWT expiry. Login and contact limits use atomic Postgres counters with 15-minute windows.

## 3. Configure and seed

Copy `.env.example` to `.env.local` with `Copy-Item .env.example .env.local` in PowerShell or `cp .env.example .env.local` on macOS/Linux.

| Variable | Value |
| --- | --- |
| NEXT_PUBLIC_SUPABASE_URL | Project URL from the Supabase Connect panel |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Project publishable or legacy anon key |
| SUPABASE_SERVICE_ROLE_KEY | Server secret or legacy service role key from [API keys](https://supabase.com/docs/guides/api/api-keys). Never expose it to browsers |
| NEXT_PUBLIC_SITE_URL | `http://localhost:3000` locally, then the HTTPS origin without a trailing slash |
| MASTER_STORAGE_MODE | `compressed` by default, `full` or `none` |
| CRON_SECRET | Generate a random secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` |
| RESEND_API_KEY and RESEND_FROM | Optional Resend key and a sender on a verified domain |

Run `npm run seed` to insert the four default categories and singleton settings without replacing existing edits. Run this before building a connected site. Restart `npm run dev` after changing environment variables. Runtime queries use Supabase REST, so no database connection string is required.

For optional published samples choose `npm run seed -- --unsplash` for [Unsplash](https://unsplash.com) images or `npm run seed -- --local-photos` for the 16 selected workspace photos. These flags publish immediately. Use only material you can publish. Sample IDs are in [collection.ts](scripts/collection.ts). Restart locally or save settings after any out-of-band seed to refresh the page.

## 4. Prepare the studio

1. Sign in at `/admin`. In Settings replace the sample location, biography, service prices, testimonials and contact email. Remove sample testimonials until you have permission to publish real ones. Add a phone number, WhatsApp digits including country code and HTTPS social URLs to enable their links.
2. Choose watermark text or upload a transparent PNG up to 2 MiB. Set size, opacity and placement. Save settings. Lettering uses a bundled Latin font. Use a logo for other scripts.
3. In Upload choose a category, drop JPG, PNG or WebP files, then select Upload as drafts. Limit each to 30 MiB, 65 megapixels, at least 100 pixels per side and a maximum aspect ratio of 6 to 1. Keep this tab open. Failed files can be retried individually.
4. In Photos expand a draft. Edit its title, descriptive alt text, caption, category and comma-separated tags. Select Published and save. Select Hero for opening slides or Featured for gallery priority. Drag the grip or use the arrows. The first ten published hero selections are used.
5. Upload and publish a portrait, then select it under Settings → About. Service packages, reviews and page text are editable there too. Change theme colours in [Global.ts](components/styles/Global.ts), font imports in [layout.tsx](app/layout.tsx) and the font names in the theme.
6. Send a test enquiry and check Inbox. Delivery to the database works without Resend. If enabled, notifications go to the configured contact email. A mail failure leaves the message available in Inbox.
7. For existing photos save the new watermark first, then choose Re-apply watermark to all photos. Keep the tab open. One request processes one image. Exempt photos and photos without masters are skipped.

### Image quality and privacy

- `full` keeps the uploaded bytes unchanged in private storage. Use this mode for exact preservation and keep a separate backup.
- `compressed` reorients and stores a high-quality WebP at quality 96, up to 3000 pixels on the longest edge. This is lossy.
- `none` discards the temporary upload after processing. Watermark changes and regeneration require a retained master. Re-upload to change the mark if there is no master.
- Public copies use quality 90 WebP with smart chroma subsampling. Width targets are 480, 960 and 2000, capped at original dimensions and 2000 on either edge. Watermarks are baked in unless explicitly skipped. Existing credits in supplied files remain.
- Drafts and unpublished rows are hidden from the site. Public bucket URLs still work if previously shared or known. Deleting a photo removes its public files and retained master. Cached copies may persist. Right-click and drag controls cannot prevent screenshots. Never use public variants for confidential proofing.
- Interrupted transfers may leave temporary objects in `masters/pending`. Check for abandoned objects older than a day before removing them with the Storage dashboard.

## 5. Verify and deploy

1. Run `npm test`, `npm run check` and `npm run build`. Tests cover image handling and the SQL policies in an isolated Postgres instance. Check a real upload, sign-out, contact receipt and phone layout against your Supabase project.
2. Keep `.env.local`, original photographs in `/photos/`, `node_modules` and `.next` out of Git. The public repository includes resized, watermarked previews. Only add previews you have permission to publish. Configure both Supabase public variables before deployment.
3. Import the repository in Vercel, choose Next.js and Node.js 24, and use the standard build command. Set all applicable variables from step 3 under Settings → Environment Variables. Keep secrets server-only. Use isolated Supabase projects for preview deployments where possible. Deploy.
4. In Settings → Domains add the domain. Enter the DNS records Vercel displays at the registrar. Once verified, set the canonical HTTPS origin in `NEXT_PUBLIC_SITE_URL` and the Auth site URL in Supabase. Redeploy after environment changes. Confirm HTTPS, metadata, `/robots.txt` and `/sitemap.xml`.
5. [Vercel Cron](https://vercel.com/docs/cron-jobs/manage-cron-jobs) reads [vercel.json](vercel.json) on production deployments. Daily at 06:00 UTC it requests `/api/keep-alive` with the configured bearer secret. Check Cron logs for HTTP 200. Missing or incorrect credentials return 401. This query gives the database regular activity. A free project's continued availability is subject to [Supabase platform policy](https://supabase.com/docs/guides/platform/going-into-prod).
6. Run Lighthouse against the deployed URL on mobile and desktop. Test keyboard navigation, reduced motion and a slow connection. Performance varies with uploaded imagery and the hosting region.

## Optional upgrades

- Private client proofing galleries with invitation access, favourites and expiring download links.
- A photography journal with editorial posts, structured metadata and related collections.
- Calendar integration for availability, booking requests and reminders.
