# Yatra Aarogya: Nepal trekking site

A front-end-only Next.js site for guided treks in Nepal. There is no backend: bookings and questions go to WhatsApp with the trek details already written in.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## 1. Set your WhatsApp number

Open `lib/site.ts` and set `whatsappNumber` to your number in international format, **digits only** (no `+`, spaces or dashes), for example `"9779812345678"`. Every booking, enquiry and "WhatsApp us" button uses it.

In the same file you can add an email address and your Nepal Tourism Board licence number; both show in the footer once filled in.

## 2. Add photos (no code needed)

Each trek has its own folder named after its URL:

```
public/treks/<trek-slug>/
  cover.jpg          ← optional: photo for the trek card and the top of the trek page
  gallery/
    01-lukla-airstrip.jpg
    02-namche-bazaar.jpg
    03-tengboche-monastery.jpg
    ...              ← add as many as you like
    captions.json    ← optional
```

- **Gallery:** drop any number of `.jpg`, `.jpeg`, `.png`, `.webp` or `.avif` files into `gallery/`. They appear in file-name order, so number them (`01-`, `02-` …) to control the order. The trek page shows the first 9 photos, a "Show all" button, and a full-screen viewer with arrow-key and swipe navigation.
- **Captions:** come from the file name: `02-namche-bazaar.jpg` becomes "Namche bazaar". To write your own, add `gallery/captions.json`:
  ```json
  { "02-namche-bazaar.jpg": "Namche Bazaar at dusk, the gateway to Everest" }
  ```
- **Cover:** if there is no `cover.jpg`, the first gallery photo is used; if there are no photos at all, a mountain illustration is shown.
- Images are resized and compressed automatically by Next.js, but keep originals under ~3 MB (around 2000 px wide) so the site stays fast.
- In `npm run dev` new photos show after a page refresh. For the production site, run `npm run build` again after adding photos.

The folder names (slugs) are:

| Trek | Folder |
| --- | --- |
| Everest Base Camp | `everest-base-camp-trek` |
| Annapurna Base Camp | `annapurna-base-camp-trek` |
| Annapurna Circuit | `annapurna-circuit-trek` |
| Ghorepani Poon Hill | `ghorepani-poon-hill-trek` |
| Mardi Himal | `mardi-himal-trek` |
| Langtang Valley | `langtang-valley-trek` |
| Manaslu Circuit | `manaslu-circuit-trek` |
| Gokyo Lakes | `gokyo-lakes-trek` |
| Upper Mustang | `upper-mustang-trek` |
| Everest Three Passes | `everest-three-passes-trek` |
| Kanchenjunga Base Camp | `kanchenjunga-base-camp-trek` |
| Tsum Valley | `tsum-valley-trek` |

## 3. Edit treks and prices

All trek content is in `lib/treks.ts`: title, region, days, altitude, difficulty, season, price, highlights and the day-by-day itinerary. **The prices are sample figures; set your own.** To show a discount, add `originalPriceUsd` (the card then shows "Save $X" and the old price struck through).

To add a trek, copy an entry, give it a new `slug`, and create `public/treks/<new-slug>/gallery/` for its photos.

## Project layout

```
app/
  page.tsx                 Home: hero search, filterable trek list, difficulty guide
  treks/[slug]/page.tsx    Trek page: facts, highlights, gallery, itinerary, booking box
components/
  TrekCard.tsx             The trek card
  TrekFinder.tsx           Search bar, filters and sorting (client)
  Gallery.tsx              Photo grid and full-screen viewer (client)
  BookingBox.tsx           WhatsApp booking form (client)
  MountainArt.tsx          Placeholder illustration when a trek has no photos
lib/
  site.ts                  Site name, WhatsApp number, contact details
  treks.ts                 All trek data
  photos.ts                Finds cover and gallery photos on disk
```
