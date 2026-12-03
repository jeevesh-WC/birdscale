# Deploying Birdscale

Next.js and Payload in one app, running as a **Hostinger Node.js web app**,
with Postgres on **Supabase**.

Hostinger's own databases are MySQL only, and Payload supports Postgres,
MongoDB or SQLite, not MySQL. Postgres on Hostinger needs a VPS. So the app
runs on Hostinger and the database lives on Supabase, which hPanel can connect
in one click.

Node.js web apps need the **Business** plan or any Cloud plan.

---

## Putting up a test site first

Worth doing before the real one. Business plans allow five Node apps, so a
staging site costs nothing extra, and Hostinger gives it a temporary subdomain
you can connect a real domain to later.

**Use a separate Supabase project for staging.** `npm run seed` overwrites
pages by slug, and you will want to re-run it on staging while you are still
changing content. Pointed at the same database as production, it would throw
away whatever Birdscale had edited.

1. Supabase: a second project, call it `birdscale-staging`. Copy its **session
   pooler** connection string.
2. hPanel → **Websites → Create site → Web App** → Import Git Repository →
   this repo, branch `main`. Choose **Use temporary domain** when asked.
3. Environment variables:

   ```
   DATABASE_URI           = the staging pooler string
   PAYLOAD_SECRET         = any long random string, different from production
   NEXT_PUBLIC_SERVER_URL = the temporary domain Hostinger gave you
   ```

   Leave `NEXT_PUBLIC_SITE_ENV` unset. It defaults to staging, which is what
   you want.

4. From your machine, against the staging database:

   ```bash
   DATABASE_URI="<staging pooler>" npm run migrate
   DATABASE_URI="<staging pooler>" ALLOW_REMOTE_SEED=yes npm run seed
   ```

5. Open the temporary domain and create the admin user at `/admin`.

The staging site carries an amber band saying what it is, `robots.txt`
disallows everything and every page is noindexed, so it cannot end up in
search results while it still says "[X] days".

**Production differs in exactly two ways:** its own Supabase project, and
`NEXT_PUBLIC_SITE_ENV=production`, which removes the band and lets the site be
indexed. Everything else is the same flow.

---

## One-time setup

### 1. Push to GitHub

```bash
git remote add origin https://github.com/baddesign12e123/Birdscale.git
git branch -M main
git push -u origin main
```

### 2. Create the Supabase project

supabase.com → New project. Keep the database password.

Then **Project Settings → Database → Connection string → Session pooler**.
Copy that one, not the direct connection.

The pooler matters here. Hostinger stops an idle app and wakes it on the next
request, so connections are opened and dropped constantly. The direct
connection will exhaust Postgres' connection limit; the pooler is built for
exactly this.

### 3. Create the Node.js app on Hostinger

hPanel → **Websites → Add Website → Node.js web app** → deploy from GitHub.
Pick this repo and the `main` branch. Hostinger detects Next.js and sets the
build itself.

### 4. Environment variables

In the app's settings, add everything from `.env.example`:

| Variable | Where it comes from |
|---|---|
| `DATABASE_URI` | the Supabase session pooler string |
| `PAYLOAD_SECRET` | `openssl rand -base64 32` |
| `NEXT_PUBLIC_SERVER_URL` | `https://birdscale.com` |
| `ZOHO_FORM_ID`, `ZOHO_ORG_ID` | Zoho webform, see below |
| `S3_*` | Supabase Storage, see below |

### 5. Create the schema and load the content, once

Payload pushes schema automatically in development only. Production uses
migrations. From your machine, pointed at the Supabase database:

```bash
DATABASE_URI="<supabase pooler string>" npm run migrate:create   # generates it
DATABASE_URI="<supabase pooler string>" npm run migrate          # applies it
DATABASE_URI="<supabase pooler string>" ALLOW_REMOTE_SEED=yes npm run seed
```

`ALLOW_REMOTE_SEED=yes` is required on purpose. The seeds overwrite pages by
slug, so running them against production after someone has edited in the admin
would throw that work away. Seed once, at the start, and never again.

### 6. Uploads

Hostinger rebuilds the app on every deploy, so anything written to the local
filesystem goes with it. Uploads therefore go to Supabase Storage.

Supabase → **Storage** → create a public bucket → **Settings → S3 connection**
for the endpoint, region and access keys. Put them in `S3_*`.

Leave them blank locally and uploads stay in `./media`, so development needs no
cloud credentials.

### 7. Zoho

Zoho CRM → Setup → Developer Space → **Webforms** → create a form for **Leads**
→ Share. From the generated HTML, `xnQsjsdp` is `ZOHO_FORM_ID` and `xmIwtLD` is
`ZOHO_ORG_ID`.

Enquiries are saved in Payload first and forwarded to Zoho second. If Zoho is
down or unconfigured the enquiry is still captured and visible in the admin,
and the log says it was not forwarded. Nothing the visitor sees changes.

### 8. Create the first admin user

Visit `https://birdscale.com/admin`. The first visit asks you to create it.

---

## Publishing after that

Push to `main` and Hostinger rebuilds. Content changes happen in the admin and
need no deploy at all.

When a change alters the Payload schema, generate and commit a migration:

```bash
npm run migrate:create
git add -A && git commit -m "..." && git push
```

Then run `npm run migrate` against production before or just after the deploy.

---

## Things worth knowing

**Cold starts.** Hostinger stops an idle app and restarts it on the next
request, so the first visitor after a quiet spell waits a few seconds. This is
how the plan works and is not a bug. If it becomes a problem the answers are a
Cloud plan, an uptime pinger, or going back to a static export.

**`npm run seed` is destructive.** It overwrites pages by slug. The guard that
refuses to run against a non-local database is there for a reason.

**Local development.** Needs a local Postgres:

```bash
npm install
npm run dev          # http://localhost:3000, admin at /admin
npm run seed         # fills a local database
```

---

## If it goes wrong

**500 on every page after deploy.** Almost always `DATABASE_URI`. Check the app
logs in hPanel, and that you used the session pooler string.

**"relation does not exist".** Migrations have not run against Supabase.

**Admin loads, pages 404.** The database is connected but empty. Seed it.

**Uploads vanish after a deploy.** `S3_*` is not set, so files went to the
local filesystem and the rebuild took them.

**An enquiry is in the admin but not in Zoho.** Expected behaviour when Zoho is
unconfigured or failing. Check the app log, then the two Zoho IDs.
