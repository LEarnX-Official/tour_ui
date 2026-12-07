# Panch Kedar Tour & Travels — website

Open `index.html` in a browser. No build step is needed. Upload the whole `website/` folder to any static host (Netlify, GitHub Pages, Hostinger, etc.).

## Fill these in before going live — `js/config.js`

| Setting | Why |
|---|---|
| `phone`, `whatsapp` | Every "WhatsApp" / "Enquire" button and the enquiry form send messages to this number |
| `email` | Shown in the contact section |
| `facebook` | Paste the real Facebook page URL |
| `payment.upiId` | A scannable UPI QR is generated from it automatically |
| `payment.qrImage` (optional) | Or drop your bank or PhonePe QR at `assets/payment-qr.png` and set this path |
| `payment.bank.*` | Account name, bank, account number, IFSC, branch |

## Content
- **Packages:** `js/data.js` holds 14 itineraries with day-by-day plans, inclusions, exclusions, prices and notes. Set `price: null` to show "Price on request".
- **Terms, booking steps, cancellation slabs, packing list:** `POLICIES` at the bottom of `js/data.js`.
- **Certificates:** GST (`assets/gst-certificate.pdf`) and MSME/Udyam UDYAM-DL-11-0028700 (`assets/msme-certificate.pdf`).
- **Photos:** `js/photos.js`. Vaishno Devi, Ujjain and Darjeeling–Gangtok use Wikimedia Commons photos; their credits show inside each itinerary and must stay. The other trips use example photos from the brochures, so replace them with your own before launch.

Each itinerary has its own link, e.g. `index.html#trip/panch-kedar`, which you can share on WhatsApp. The print button in an itinerary saves it as a clean PDF.

## Deploy on Cloudflare

This is a static site: there is no build step, and the files in this folder are the final output.

**Option A: Cloudflare Workers (static assets).** `wrangler.jsonc` is already set up.
```bash
npm install
npx wrangler login
npm run deploy        # publishes to https://tour-ui.<your-subdomain>.workers.dev
```
You can also connect this GitHub repo in Cloudflare (Workers & Pages → Create → Import a repository). Leave the build command empty and keep the deploy command `npx wrangler deploy`.

**Option B: Cloudflare Pages.** Connect the repo, set Framework preset to **None**, leave the Build command empty, and set the Build output directory to `/`.

`_headers` sets caching and security headers, and `.assetsignore` keeps config files from being served.
