# FlowLynks — marketing site (MVP)

Next.js + TypeScript + Tailwind. App code lives in this folder (`web`) inside **FlowLynksFolder**; strategy PDFs and plans stay in the parent folder or `files/`.

## Run locally

1. Open a terminal.
2. Go to this app root:

   ```bash
   cd FlowLynksFolder/web
   ```

   (Full path on this machine: `c:\Users\USER\Andela\FlowLynksFolder\web`.)

3. Install dependencies (first time or after `package.json` changes):

   ```bash
   npm install
   ```

4. Optional: copy environment template (no keys needed for Step 1):

   ```bash
   copy .env.example .env.local
   ```

   On macOS/Linux: `cp .env.example .env.local`

5. Start the dev server:

   ```bash
   npm run dev
   ```

6. Open the URL shown in the terminal (default [http://localhost:3000](http://localhost:3000)).

Stop the server with **Ctrl+C**.

## Production build

```bash
npm run build
npm run start
```

## Deploy (Vercel)

If the Git repository root is **FlowLynksFolder**, set the Vercel project **Root Directory** to `web` so builds use this `package.json`.

## Stack

- [Next.js](https://nextjs.org)
- TypeScript, ESLint, Tailwind CSS v4

No Clerk or other auth in the public marketing MVP unless a client portal is added later.
