# Graduation Invitation

A mobile-first online graduation invitation. Guests can view the event details, RSVP, leave wishes and browse a photo album that the owner manages. The interface is in Vietnamese.

## Features

- Animated invitation with a calendar and map
- RSVP form with validation
- Guest wishes with emoji
- Public photo album with tag filters
- Photo editor for the owner, with camera capture, frames and draggable stickers
- Private guest list for the owner

## Tech stack

React 19, Vite 8, Tailwind CSS 4, Framer Motion, React Router, React Hook Form, Zod, Supabase

## Getting started

You need a recent Node.js LTS release and a [Supabase](https://supabase.com) project.

1. Clone and install:

   ```bash
   git clone https://github.com/ancoldly/thuyoanh_gif.git
   cd thuyoanh_gif
   npm install
   ```

2. Create `.env` with your own values:

   ```dotenv
   VITE_SUPABASE_URL=
   VITE_SUPABASE_ANON_KEY=
   VITE_GOOGLE_MAPS_EMBED_URL=
   ```

3. Set the owner account. Replace the owner email in `supabase/schema.sql`, `src/App.jsx`, `src/pages/AlbumPage.jsx` and `src/pages/LoginPage.jsx`. In `schema.sql`, also replace the password with a strong one, and do not commit it.

4. Run `supabase/schema.sql` in the Supabase SQL Editor. It creates the tables, access policies, `graduation-album` storage bucket and owner account.

5. Start the app:

   ```bash
   npm run dev
   ```

## Routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Invitation, RSVP and wishes |
| `/album` | Public | Photo album, with editing tools for the owner |
| `/login` | Public | Owner login |
| `/danh-sach` | Owner | RSVP list |

## Data access

Row Level Security controls access in Supabase. Anyone can submit an RSVP or wish and read wishes and photos. Only the owner can read RSVPs or change the album.

## Deployment

Run `npm run build` to create a production build in `dist/`. `vercel.json` includes the rewrite that client-side routing needs on Vercel. Add the three environment variables to your Vercel project.
