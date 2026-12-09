# Bayt Logistics — freight forwarding demo site

A bilingual (English / Arabic, RTL) static demo website for a freight forwarder
shipping from China to Kuwait, Dubai and the GCC. Built as a prototype to show a client.

Styled with the **Bayt Solution Design System** (indigo / royal gold / slant gray,
Montserrat · Poppins · Inter, Noto Sans Arabic).

> Everything is demo content: company details, clients, testimonials, credentials and
> shipment data are illustrative. Forms send nothing; tracking uses three fake shipments.

## Stack

- Next.js 15 (App Router) with `output: "export"` → fully static HTML in `out/`
- TypeScript, Tailwind CSS v4, lucide-react icons
- Stock photos from Unsplash (see `public/images/CREDITS.md`)

## Run

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en/
npm run build      # static site in ./out
```

## Pages (each under /en/ and /ar/)

| Path | What it is |
| --- | --- |
| `/` | Home: hero, tracking box, stats, services, route map, why us, how it works, clients, testimonials |
| `/services`, `/services/[slug]` | Overview + 6 service pages (sea, air, land, customs, warehousing, door-to-door) |
| `/network` | Route map, Kuwait & Dubai offices, origins in China, countries served |
| `/quote` | 3-step quote request form (demo: shows a reference number, sends nothing) |
| `/track` | Fake tracking — try `BYT-240581`, `BYT-240592`, `BYT-240613` |
| `/tools` | CBM / chargeable weight calculator, container sizes, Incoterms |
| `/about`, `/faq`, `/contact` | Company, FAQ, contact details + form (demo) + map |

## Editing content

All copy lives in `src/content/en.ts` and `src/content/ar.ts` (same shape, type-checked).

## Deploy to Vercel

Push to GitHub, import the repo in Vercel, keep the default Next.js settings.
