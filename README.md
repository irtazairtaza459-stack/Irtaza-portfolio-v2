# Irtaza Portfolio (v2)

A clean, static personal portfolio website with a warm editorial theme.

- **Live contact form:** messages are sent directly to Gmail inbox via [FormSubmit](https://formsubmit.co).
- **Optional Supabase:** messages can also be saved to a Supabase table.
- **Static site:** works on Vercel, Netlify, GitHub Pages, or any static host.

## What's inside

- `index.html` — Home
- `about.html` — About / education / journey
- `skills.html` — Skills
- `projects.html` — Projects
- `contact.html` — Contact form (sends to Gmail inbox)
- `css/style.css` — Theme styles
- `js/site-data.js` — Your personal info + form/Supabase settings
- `js/main.js` — Nav, animations, contact form handler
- `supabase-setup.sql` — Optional SQL to create the messages table

## 1) Run locally

Just open `index.html` in a browser, or use any static server:

```bash
# Python
python -m http.server 5500

# Node (npx)
npx serve .
```

Then open http://localhost:5500

## 2) Contact form (Gmail inbox)

The contact form is already configured to send messages to:

**irtazairtaza459@gmail.com**

It uses FormSubmit AJAX endpoint. On the **first submission**, FormSubmit will send a confirmation email to that address — click "Activate" once, and after that every message will arrive in the Gmail inbox automatically.

To change the recipient email, edit `js/site-data.js`:

```js
formSubmitEmail: 'your-email@gmail.com',
```

## 3) Optional: Save messages to Supabase

This keeps a copy of every message in a Supabase database.

1. Create a free project at https://supabase.com
2. Open the SQL Editor and run the contents of `supabase-setup.sql`
3. In `js/site-data.js`, add your project URL and anon key:

```js
supabaseUrl: 'https://YOUR_PROJECT_ID.supabase.co',
supabaseAnonKey: 'YOUR_ANON_PUBLIC_KEY',
```

You can find these in Supabase Dashboard → Project Settings → API.

## 4) Deploy on Vercel (recommended)

1. Push this repo to GitHub.
2. Go to https://vercel.com → "Add New Project" → import the repo.
3. Framework preset: **Other** (static). No build command needed.
4. Deploy.

Vercel will give you a live URL. Every push to `main` auto-deploys.

## 5) Deploy on Netlify / GitHub Pages

- **Netlify:** drag-and-drop the folder at https://app.netlify.com/drop, or connect the GitHub repo.
- **GitHub Pages:** Repo Settings → Pages → Source: "Deploy from a branch" → `main` / `/ (root)`.

## 6) Create a new GitHub repo and push

```bash
git init
git add .
git commit -m "Initial commit: portfolio v2"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git
git push -u origin main
```

Replace `YOUR_USERNAME/YOUR_NEW_REPO` with your new repo name.

## Customize

- Edit your name, email, skills, projects in `js/site-data.js` and in the HTML files.
- Replace `images/profile.svg` with your own photo.
- Colors/fonts are in `css/style.css` under `:root`.

## Note about "Supabase deploy"

Supabase is used here as a **backend/database** for contact messages (optional). Static site hosting is best done on Vercel/Netlify/GitHub Pages. This project is ready for all of them.
