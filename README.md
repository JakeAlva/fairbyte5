
# FairByte — Next.js + Tailwind

A clean, fast marketing site for FairByte built with Next.js (App Router) and Tailwind CSS.

## Local dev

```bash
npm install
npm run dev
```

## Configure contact email (optional)

Create `.env.local` in the project root:

```
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=you@example.com
```

If you skip this step, contact form submissions are simply logged on the server (works fine for demos).

## Build

```bash
npm run build && npm start
```

## Deploy

You can deploy with **Vercel** (recommended) or Netlify. See the chat message for step‑by‑step instructions.
