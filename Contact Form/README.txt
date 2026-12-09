AJMAL CONTACT FORM — SERVERLESS / ONLINE VERSION

You do NOT need to install XAMPP, Apache, MySQL, PHP, or any server software
on your computer. This project uses Supabase's hosted database and Auth, and
can be hosted as static files on GitHub Pages, Netlify, or similar.

SETUP
1. Create a free Supabase project at https://supabase.com/.
2. Open Supabase Dashboard > SQL Editor. Copy supabase_setup.sql into it.
   IMPORTANT: Create your admin user in Authentication > Users first, copy its
   UUID, replace YOUR_ADMIN_USER_UUID in SQL, and run the SQL.
   If you already ran the SQL before replacing UUID, edit the policies in SQL
   Editor: remove the old policies and create them again with your real UUID.
3. Supabase > Project Settings > API: copy Project URL and anon/public key.
   Put these in config.js. Never use the service_role/secret key in browser files.
4. Upload all files (index.html, style.css, contact.js, config.js, admin.html,
   admin.js, admin.css) to static hosting. No backend/server installation.
5. Contact page: your published site's index.html.
   Admin dashboard: your published site's admin.html.
6. Login with the email/password you created in Supabase Authentication.

DATABASE / PRIVACY
- Form messages are stored in Supabase's hosted Postgres database.
- Public users can insert messages only; RLS policies prevent public reading.
- Only the specified Supabase admin UUID can read/update/delete messages.
- Admin dashboard supports login, viewing, marking read, and deleting.
- Do not expose service_role keys. Keep admin credentials private.

EMAIL ALERTS
This starter saves messages to the online database but does NOT send an email
notification automatically. Email alerts need a trusted serverless function
(Supabase Edge Function) plus an email provider (for example Resend) and secret
API keys stored server-side. Never put email API secrets in config.js.
