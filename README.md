# Art Planet by Roshani Sahu

Premium creative studio website — customized paintings, murals, resin art, designer rangoli, gifts, and celebration services. Official Creative Partner of InBidz.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide icons

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## WhatsApp configuration

Set the verified number in one place:

`src/lib/config.ts` → `ARTIST_WHATSAPP_NUMBER`

Set to digits-only international format (currently `916263566654` / +91 62635 66654). All CTAs, forms, and the floating button use this value.

## Still needed from the studio

- Verified WhatsApp number
- Production domain (for canonical URLs / `SITE.url`)
- Email and studio address (only if verified — currently omitted)
- Dedicated bridal mehndi / makeup photographs (sections render without misusing other artwork)

## Asset notes

Studio media lives in `public/assets/` (copied from the project `assest/` folder). Gallery categories were assigned by visual inspection of each image.
