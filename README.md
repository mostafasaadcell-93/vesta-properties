# Vesta Properties — demo site

Pitch demo for **Vesta Properties** (Instagram `vesta.properties.lb`), a real estate consultancy in Batroun, Lebanon.
Same engine and features as the Concept Properties site, in Vesta's navy and gold with the tower logo.

Static HTML/CSS/JS, no build step. Open `index.html` or deploy the folder as-is.

## Structure

| Path | What |
|---|---|
| `index.html` | Views: Home, Properties, Listing, About, Contact (hash routing) |
| `assets/css/site.css` | Design: navy bars with gold labels, as on their posts |
| `assets/js/data.js` | `VP_MEDIA`, `VP_LISTINGS`, `VP_CONTACT` — edit listings here |
| `assets/js/i18n.js` | Arabic dictionary + RTL toggle |
| `assets/js/site.js` | Routing, filters, listing pages, zoning diagram, lightbox, map, WhatsApp forms, intro |
| `assets/media/` | Images (WebP, with tiny blur-up placeholders) |
| `assets/img/` | Icon + share image |

## Listings

12 listings taken from their Instagram posts (10 plots of land, a villa and a building), each with the posted
size, price per sqm, total price and zoning. All enquiry forms open WhatsApp to +961 71 961 064.

## To swap before going live

- **Images**: each plot shows an illustrated map (`map-*`), and the villa and building use stock photos. Replace them with Vesta's own photos and drone shots.
- **Logo**: the tower is a redrawn version of their logo. Replace it with their original file when they send it.
- **Totals**: two posts show a total that differs slightly from size × price per sqm (Jdabra, Kfar Abida 1,794 sqm). The site shows the totals as posted.
- **Map pins** are approximate.
