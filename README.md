# Kiln & Collar Barbers — fictional demo site

This is a **portfolio demo** built by [Grok Sites](https://gs-groksites.pages.dev) to show what a small-business website can look like.

**Kiln & Collar is a fictional business.** Feldmere is a fictional town. The address, phone number, email, hours, prices, and testimonials are samples for the demo only. Testimonials are labeled “Sample testimonial.” Barbers are shown as stylized initials, not portraits.

Live demo: https://gs-demo-barbershop.pages.dev
Cloudflare Pages project: `gs-demo-barbershop`
GitHub: `groksites-client-demo-barbershop`

Every page is `noindex, nofollow`. Do not present this shop as real.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, services overview, sample prices, shop story, sample testimonials, visit teaser |
| `services.html` | Cuts, fades, beard work, hot towel shaves, and combinations, with **sample prices** clearly marked |
| `barbers.html` | Four fictional chairs, introduced with stylized initials (not realistic portraits) |
| `gallery.html` | Shop and work photographs, with a simple lightbox |
| `book.html` | Sample booking widget (in the style of Booksy/Squire, not affiliated) plus walk-in information |
| `visit.html` | Sample hours, fictional address, map placeholder (not a live map), contact form |
| `404.html` | Custom not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | All styles. Colors are CSS variables in `:root` |
| `script.js` | Mobile menu, sample forms, booking widget, gallery lightbox, footer year, scroll reveal |
| `images/` | Generated photos, saved as optimized WebP |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |

Preview locally: `python3 -m http.server 8991` then open http://127.0.0.1:8991/

## How to edit

- **Colors:** change the CSS variables at the top of `styles.css` (`--ink`, `--bone`, `--crimson`, `--slate`, and the rest).
- **Copy and hours:** edit the HTML page where the text appears. Hours are marked “Sample hours” on Home and Visit.
- **Services and prices:** edit the lists in `services.html` and the `SERVICES` array in `script.js` so the booking widget stays in sync. Keep the “Sample menu and prices” notice unless a live client has confirmed real prices.
- **Address, phone, email:** replace `14 Station Row`, `(555) 555-0117`, and `hello@kilnandcollar.example.com` in the footer of every page and on `visit.html` / `book.html`. Phone is a `tel:+15555550117` link.
- **Barbers:** initials and short bios live on `barbers.html`. The booking widget reads the `BARBERS` array in `script.js`. Do not add realistic portraits of real people without consent.
- **Photos:** replace files in `images/` (keep the same filenames, or update the `src` attributes). Prefer compressed WebP.
- **Contact and booking forms:** they are static. `script.js` shows a sample confirmation and sends nothing. Connect a real booking tool (and a form service) before a live launch.
- **Fonts:** [Oswald](https://fonts.google.com/specimen/Oswald) for headings, [Newsreader](https://fonts.google.com/specimen/Newsreader) for italic accents, and [Outfit](https://fonts.google.com/specimen/Outfit) for body text, loaded from Google Fonts in each HTML file.

## Placeholders to replace for a real client

- Business name, city, and contact details
- Hours and service prices (only after the client confirms them)
- Form backend and a real booking tool
- The map placeholder (a real embed, if the client wants one)
- Sample testimonials (use only real, approved quotes)
- Barber names and photos (only with consent)
- `noindex` should stay on a demo; remove it only for a real launch

## Deploy (Cloudflare Pages)

Deploy only the site files (not `_preview/`, `.git`, or `images/src`; README is optional):

```bash
tmp=$(mktemp -d)
cp *.html *.css *.js favicon.svg og-image.jpg robots.txt "$tmp"
cp -R images "$tmp/images"
rm -rf "$tmp/images/src"
cd "$tmp" && mkdir -p node_modules/.cache
npx --yes wrangler@3 pages deploy . --project-name gs-demo-barbershop --branch main --commit-dirty=true
```

Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment.
