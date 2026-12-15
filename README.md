# Irtaza Portfolio (v2) — Supabase Powered

A clean, static personal portfolio website (frontend-only) with a warm editorial theme.

**Everything backend is handled by Supabase (BaaS):**
- **Database** — contact messages stored in Supabase table
- **Auth** — admin login (Supabase Auth)
- **Realtime** — new messages appear live in dashboard
- **Edge Function** — sends email notification to Gmail inbox on new message
- **Security** — Row Level Security (RLS) policies

Frontend is static (HTML/CSS/JS) and can be hosted on Vercel.

## What's inside

- `index.html`, `about.html`, `skills.html`, `projects.html`, `contact.html` — public pages
- `login.html` — admin login (Supabase Auth)
- `admin.html` — admin dashboard (messages from DB, realtime, delete)
- `js/site-data.js` — your info + Supabase config
- `js/supabase-client.js` — Supabase client init
- `js/main.js` — UI + contact form submit
- `supabase-setup.sql` — database table + RLS + realtime setup
- `supabase/functions/send-contact-email/index.ts` — Edge Function for Gmail email notification

## Setup Steps (Supabase)

### Step 1 — Create Supabase project
1. Go to https://supabase.com and sign in.
2. Click **New project**.
3. Choose a name, password, region. Create project.

### Step 2 — Get API keys
1. Open project → **Settings** → **API**.
2. Copy:
   - **Project URL** (e.g. `https://xxxx.supabase.co`)
   - **Publishable/anon key**
3. Put them in `js/site-data.js`:
   ```js
   supabaseUrl: 'https://xxxx.supabase.co',
   supabaseAnonKey: 'YOUR_PUBLISHABLE_KEY',
   notifyEmail: 'irtazairtaza459@gmail.com'
   ```

### Step 3 — Create database table + security + realtime
1. Supabase Dashboard → **SQL Editor** → **New query**.
2. Paste the contents of `supabase-setup.sql`.
3. Click **Run**.

This creates:
- `messages` table
- RLS policies (public can insert, only authenticated admin can read/delete)
- Realtime publication for `messages`

### Step 4 — Create admin user (for login/dashboard)
1. Supabase Dashboard → **Authentication** → **Users**.
2. Click **Add user** → **Create new user**.
3. Enter your admin email and password.
4. (If email confirmation is on, confirm the user or disable confirm email in Auth settings.)

Use this email/password to log in at `/login.html`.

### Step 5 — Email notifications to Gmail (Edge Function)
This makes contact form messages go to your Gmail inbox via Supabase.

1. Install Supabase CLI: https://supabase.com/docs/guides/cli
2. Login and link project:
   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   ```
3. Set secrets (use Resend for email delivery):
   - Create a free account at https://resend.com and get an API key.
   ```bash
   supabase secrets set RESEND_API_KEY=your_resend_api_key
   supabase secrets set NOTIFY_EMAIL=irtazairtaza459@gmail.com
   ```
4. Deploy the function:
   ```bash
   supabase functions deploy send-contact-email
   ```
5. Done. New contact messages will be saved in DB and emailed to your Gmail.

> Note: With Resend free tier, you may need to verify your domain for custom "from" addresses. For quick testing, the default onboarding sender works for sending to your own email.

## Step 6 — Deploy frontend (Vercel)
1. Push code to GitHub.
2. Vercel → Add New Project → import repo.
3. Framework preset: **Other** (static). No build command.
4. Deploy.

## How to explain to sir (short)
“Ye project frontend-only hai (HTML/CSS/JS). Backend ke liye maine Supabase (BaaS) use kiya hai. Contact messages Supabase Database mein store hote hain, admin login Supabase Auth se hota hai, dashboard realtime updates Supabase Realtime se leta hai, aur email notification Supabase Edge Function se jati hai. Security RLS policies se handle hoti hai. Mujhe apna server/database khud manage nahi karna pada.”

## Local run
```bash
npx serve .
``` 

Open http://localhost:3000 (or shown port).
