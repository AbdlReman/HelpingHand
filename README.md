# The Helping Hand Community

Community website for **The Helping Hand Community** (Islamabad, Pakistan) — Next.js App Router, TypeScript, Tailwind CSS, MongoDB, and Cloudinary.

## Features

- Static pages: Home, About, Projects, Contact
- Dynamic **Donate** form → MongoDB + Meezan Bank details + WhatsApp confirm link
- Dynamic **Volunteer** registration → MongoDB
- Password-protected **Admin** dashboard (`/admin`) with status updates

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Fill in `.env.local`:

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key (optional for static images) |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret (optional for static images) |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `ADMIN_SESSION_SECRET` | Cookie signing secret |

4. Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin: [http://localhost:3000/admin](http://localhost:3000/admin).

## Project structure

```
app/                 # Routes (App Router)
components/          # UI (Header, Footer, forms, admin)
lib/
  actions/           # Server Actions (donate, volunteer, admin)
  models/            # Mongoose models
  auth.ts            # Admin cookie auth
  cloudinary.ts      # Image URL helpers
  constants.ts       # Site content, projects, bank details
  mongodb.ts         # DB connection
```

## Images

Project/hero images currently use curated Unsplash URLs (allowed in `next.config.ts`). Replace them in `lib/cloudinary.ts` with your Cloudinary public IDs after uploading assets to a `helping-hand/` folder.

## Scripts

- `npm run dev` — development
- `npm run build` — production build
- `npm start` — start production server
