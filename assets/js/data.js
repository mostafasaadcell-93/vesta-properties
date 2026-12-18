/**
 * Vesta Properties: site data.
 *
 * MEDIA: every image registered once by id. src = full WebP, thumb = 900px WebP for cards,
 * lqip = tiny blurred preview shown while it loads.
 *   map-*   illustrated maps that stand in for each plot until Vesta's own photos and drone shots arrive
 *   others  stock photos (hero, bands, and placeholders for the villa and the building)
 */
window.VP_MEDIA = {
  "hero-coast": {"src": "assets/media/hero-coast.webp", "thumb": "assets/media/hero-coast-sm.webp", "width": 2000, "height": 1171, "alt": "Coastal cliffs and a calm bay at sunset", "lqip": "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADwAwCdASoYAA4APu1iqU2ppaOiMAgBMB2JZQC7ACP/xN1mLvaeAxsAAP7FXAnuh7Yr7muEozW6tB1haFoMZFaRGGck+1gS1jcq+FefrobUtM6QLUzJTw5d3s3SDFtFCl9bA1GcKznQAA=="},
  "blue-harbour": {"src": "assets/media/blue-harbour.webp", "thumb": "assets/media/blue-harbour-sm.webp", "width": 1500, "height": 1000, "alt": "Green hills and a harbour town on a bright blue coast", "lqip": "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAACwBACdASoYABAAPu1iqU2ppaOiMAgBMB2JbACdMoGvgAMr+xCwuvufFT/aF7sAAP4ja5frpQInreqI0bCnNvEX2tgATJ206pj7Cnemq72nbQ2JBbWddjyKUO/af2PEjdVvbdf8Wvo0H1Z5L2m5+to8Foj8rRedXrhFrSVIe0yldBJmlN7zCNy+2GlD91rPGVh7ppKe+1bjDAXRJOiBjlTCn1x8Lyf2b9vVKXDBhPSDGQdISQEoFf7H/wAAAA=="},
  "palm-road": {"src": "assets/media/palm-road.webp", "thumb": "assets/media/palm-road-sm.webp", "width": 1440, "height": 960, "alt": "Coastal road lined with palm trees at sunset", "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAACQBACdASoYABAAPu1iqk2ppaQiMAgBMB2JYwC7ACPptSLKSia1v1pmzsYaMAAA/tSfgZUie9WzbzfbgnFJG7KA8XlrS27WI11IibL5Vi9D75fgbLVrq0xwBy+oL7EfkBqLh3Vw72rupSvTaUWL9YlMCaJbma1aUrH5YXYKAN2ml6v3sDWOC5eHwAA="},
  "modern-villa": {"src": "assets/media/modern-villa.webp", "thumb": "assets/media/modern-villa-sm.webp", "width": 1680, "height": 847, "alt": "Modern villa with timber slats and a pool among palms", "lqip": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoYAAwAPu1iqk2ppaQiMAgBMB2JQBOgBDtNookoletUSbaQAP7ecSOv8Nqp/bs1+AFIquFK6dQS9Sl9pj3rYxP7sD3kYVZwt/WhDCKZvkMBDYF0LG8y4Yt0NXDPq4eHQW0rVXYRl1A/aatcWJFpNFk5krYAAA=="},
  "pool-night": {"src": "assets/media/pool-night.webp", "thumb": "assets/media/pool-night-sm.webp", "width": 1920, "height": 1031, "alt": "Pool lit at night in front of a residence", "lqip": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAADwBACdASoYAA0APu1iqk2ppaQiMAgBMB2JbACdMoRwIsBxf9j/gUFu9ME+zhdtZaAA/rxpQo/O9ib14ShmG2RrdiwjGGI/BjwVrCvRlFO1yCObRNlr7qHMRxBdGHxu3ec5JNWlmLWK2DcKe156NqmvlWpZeMtmI5O1XjI4zssRLl380CGlEZn2OWAsf9rXCvIi4AuCBw8HvO4HJGgxFC37GeDcXOIqHsSSdYqQB/AAAA=="},
  "sea-living": {"src": "assets/media/sea-living.webp", "thumb": "assets/media/sea-living-sm.webp", "width": 2000, "height": 1074, "alt": "Living room with arched windows opening onto a sea-view balcony", "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABwAwCdASoYAA0APu1iqk2ppaQiMAgBMB2JQBWABFfPRU93fWQA+3P+4NFfTP+lYwn6zZO1cCq9yrTtHv7trhivW1yD1eZLpZzHdibbnvafkP+NAUKx+hYSNmTjibOEZM53obtVmnK6Kc8Y0zJFGJK9ZvRoeUbDTMvd+vTYxyFdHPdGvzWpMoKAAAA="},
  "white-kitchen": {"src": "assets/media/white-kitchen.webp", "thumb": "assets/media/white-kitchen-sm.webp", "width": 1420, "height": 730, "alt": "White kitchen with an island and timber stools", "lqip": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAADwAwCdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdAB6wMTbiJBk/s4AAAP5YHka5YFJ+E6atvH9k5AOkRduZQCj9YdLEVrsxFyemKhYgSGhVhJHAx1Ccl6f96ZvXI+Qkja8msAy9JQKCN75/ctWFdkdzxrVUtxN+SncIK/wVzWN4PblCvJksrnLdcI0TZkAA"},
  "soft-bedroom": {"src": "assets/media/soft-bedroom.webp", "thumb": "assets/media/soft-bedroom-sm.webp", "width": 1340, "height": 740, "alt": "Bedroom with layered bedding and a reading corner", "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JQBYdhHuEfN9Gjk1ZzASgAM49dOs7qAGLdqvNwd6UZx9RPmw1pKm/qIfnNvqBSKQgWLXG8HsjhAts2xU0R8s28KlEsCcK7JUI5VSad1XTLh/qISv2bZh6vb//HwXJnI5lX9f4+E9Fs5nsnhCfgHRAAAA="},
  "brick-duplex": {"src": "assets/media/brick-duplex.webp", "thumb": "assets/media/brick-duplex-sm.webp", "width": 1920, "height": 1152, "alt": "Modern brick and black-clad residential building", "lqip": "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAACQBACdASoYAA4APu1iqU2ppaOiMAgBMB2JagCdMoAlphOcrTufTzxgEaTX7wAA/ucj7P9PFQyVqgben8adnFQhodWxoRqEgKJLqAS+7s4KmJP//beF7/9lqaDGwVQpPGH6X6rJuBsFO5OSkfQE8XOPu6sNA6qPcgLFjY+CvQ/UUrFP/p5p0T2lIgn8tWkwhoR5YJLIjmk4AAAA"},
  "map-kfifane": {"src": "assets/media/map-kfifane.webp", "thumb": "assets/media/map-kfifane-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRq4AAABXRUJQVlA4IKIAAAAQBQCdASoYABwAPu1or1AppaSiqAqpMB2JQBb3AdZlBRZBeXfksb0VPcaa5NgrWbQAAP0d8Ug1MI6N7D24kF1z4Q4BYHUHxomDARqz4Wou2fawme7+F3hg8h+hz0PGky+2Ga7JzVKM3hzBgFENCWJ/I5PMGpXbSz7hQm7WvJ6xI9MbO+bSfkS1I9Dyp80hgwo+g6pB/0iF/n5G2c8vULQAAAA="},
  "map-jdabra": {"src": "assets/media/map-jdabra.webp", "thumb": "assets/media/map-jdabra-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAAAwBQCdASoYABwAPu1ur1IppiQiqAgBMB2JaACdAAy6Uk32EQgHo7a+31h7p+VhPlu6AADON3kjSeIJCiPpWysVadfVSRlpkqvKu8O1DC5omC6oqLy8AS5fyi+giSK0LWM89v4hz+LN6ttVEBQfijevS5vnxJ9EZDUHseXC7TPIkcPz0o9Jyyo+MNaCuSPHi6XlDCIfzhhKp5gvXOpZRmTdoDpD5lNgfnNfeDsUwyxh8gsxtp5/pLDBCXQfZm5UCf/deeM0+onWsLFjDE6cWTxknO1uCURFgAAAAA=="},
  "map-hasroun": {"src": "assets/media/map-hasroun.webp", "thumb": "assets/media/map-hasroun-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAADQBQCdASoYABwAPu1qr1CppaQiqAqpMB2JQBajW/DSwbuew8FlrLMRiANl6dQTFj9y8wQhSAAAAP4Yf/dBtEw1I1rkGw3xCIxQSLJXF3b6/h0+bRGr2nmbt3FlwfbQozruC9sUPhUChTpRouWBWEil+Zujb8LSAGvrfEgpCMmwoZ9ZlVUiDciK0GbN6mzrXiCz/Tvd0WDHMr5MFqYe7pMiKD7uMr2+VDDF0ez0wAA="},
  "map-batroun-open": {"src": "assets/media/map-batroun-open.webp", "thumb": "assets/media/map-batroun-open-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAABwBQCdASoYABwAPu1qqU8ppiOiMBgIATAdiWgAqSPAgOfy+/plGJwTO8zbML4lLs1DTNoAAPispp68ONczlXLDvAZNOi8oKrkDXtuSOdE8B49Bn5JxXAfZfJg3n246CDAxG2AEiyZkpg0wRVYwezx9kCE10qfPDvEvQno79i8O6ZjJLoWxsfvSKAAlZG+NaMpg3ZGdRX7qzULGi4wufPkfdrFkYkJrvlZ+cTo63KZvlPB2n0NiBF10PgAAAA=="},
  "map-kfar-abida-permit": {"src": "assets/media/map-kfar-abida-permit.webp", "thumb": "assets/media/map-kfar-abida-permit-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAABwBQCdASoYABwAPu1qr1CppaQiqAqpMB2JZACdM5OBOTIvihR38bfvavv8bv+Z5GcELXQAAP7uoSFyKMMcN7WMQxhmxuyCsPI5pV8CqpyT8jcRMnDl0ttS5gBG92eX7g+fwC9dBfV+7OW5YOYiodkooKoaDyeRWfNL3ZoZVWuT1iz2aZB7x3sKq6W5OyGeM7eu7QgPHpSXAwvPGm+KaQiML5TEOLgWlCYgERCDVUageJKPT/pEOh/wLIWrV0cOs8h/BftVpUAAAA=="},
  "map-abrine": {"src": "assets/media/map-abrine.webp", "thumb": "assets/media/map-abrine-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAACwBQCdASoYABwAPu1kqk2ppaQiMAgBMB2JZgCnGbNBLkQa/uJ6sI8dBi0W06jeOc73ciWPD0AA/qNoEuGLLN/0pkbZkdNLyqz7Ih94oGFnzCKxA1uadhY0UcocECZRr3bPnT5GOxThF9iy2wSBUdch01SoeYrxYEflw4CijzJMYSRdEnm2UfTy/QES++8P5cRsLmkofQ6zKsTJHrgmA5yOC5sa8jBYSl/0BAt/PMb8bZWa9Pr4yMKJrK2DoOOaxfvjIU0KX/Gc9XGctLz9oOmPAAA="},
  "map-barbara": {"src": "assets/media/map-barbara.webp", "thumb": "assets/media/map-barbara-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRtwAAABXRUJQVlA4INAAAABwBQCdASoYABwAPu1gq1AppKOisBgIATAdiWYAnTMhgTJNLlG9NeXYix4Vf+JiSrVHQ4AAAP7d/BP8qYGbg5N13prZfoJHxDfZhopd7XpBV/w5ihJsoQSy6doLVAZkECQysaF5jhVQX6rgwwYOa876Lg3evfH7KjaPA/CEGQ5kMTnrYefPG+L0KMelxhoG19W27+y0PyaGTI1y5zuIAkQxew++l3fPusxQXlMrgGQckvxennAuV/MHntN+AWD+CkNlyMz5HkRYNzbhDxl2JIAA"},
  "map-kfar-abida-slope": {"src": "assets/media/map-kfar-abida-slope.webp", "thumb": "assets/media/map-kfar-abida-slope-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRsYAAABXRUJQVlA4ILoAAAAwBQCdASoYABwAPu1irFAppSQisBgIATAdiWYAnQAMG48nq/OlDWtlgiGLoQvu5J14AAD+Tv2SSqvWhRcpHVNl4BCulG78t7b6Zd0QFNYz7E24FD0rGjnc/NU6piIWGocJB+MhrbvgvlD6Netksge4IQpvQmuwGCnkCAiNiocAQOtv+dl/IkQvyIiZxpga9tFUy6i3K7ziqNsAQM02eZbuP5biUpHNb3syZI1bx6p+nnFsAkQNm83wAAA="},
  "map-brisat": {"src": "assets/media/map-brisat.webp", "thumb": "assets/media/map-brisat-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAABQBQCdASoYABwAPu1qrVCppaQiqAqpMB2JYgCdMswAfbPW+pOKrYO3RSlzkoMk325GJ4AA7/fpdrK/b21juFwpu7Rnm13F4uOTRQZFdWUYQ4PeNhaBoCbnfy7thXvkxh7AuT2YPAc198iyF3IV4Bp/Hd+2iucqP9t1JHOKz3UyW4rZ9EC8GqpB2c+YfTTS0l4Wl9/n4h4M6BN8AAA="},
  "map-batroun-souks": {"src": "assets/media/map-batroun-souks.webp", "thumb": "assets/media/map-batroun-souks-sm.webp", "width": 1500, "height": 1725, "alt": "Illustrated map of the plot", "lqip": "data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAABwBQCdASoYABwAPu1srFEppiQiqAqpMB2JaACdMw6Blo+BTAZPtvpgqZQcaalzvhQsHNYAAP7uoKLp9ohhJVh07jQjhq7Ct0yZfm0g++Gv0NxZ2N2NTen/siF9hbKM+woXAfkXtV5KL52QiLmvxk142zJGa+25zdfrBobyAXzZvoc5sU5VBbFtMW1OfQlQjrrmExmmys+zBXp9HKi0tvvvFLx6Hnd4kHM2MN5jfDMLIXTS+bGErxJjJUAAAA=="}
};

/**
 * LISTINGS: order here = order on the site. Every figure is taken from Vesta's Instagram posts.
 *   deal: "sale" | "rent"      type: "Land" | "Villa" | "Building"
 *   price: total in USD        ppsqm: price per sqm as written on the post (else worked out from price / area)
 *   area: plot size for land, built area for villas and buildings
 *   zoning: [ground coverage %, total built %] as on the posts, e.g. 25/50
 *   facility: the short line shown on cards (usually the view)
 *   pin: approximate [lat, lon] for the map; mapLabel: false hides the name when a nearby pin already shows it
 */
window.VP_LISTINGS = [
  {
    slug: "kfifane-land", title: "Land in Kfifane, Batroun", deal: "sale", type: "Land",
    price: 522160, ppsqm: 80, area: 6527, zoning: [25, 50],
    location: "Kfifane", region: "Batroun", facility: "Open natural view",
    summary: "6,527 sqm with an open natural view, ten minutes from Batroun.",
    description: "A 6,527 sqm plot in Kfifane with an open natural view over the hills, ten minutes from Batroun. A good size for bungalows or a residential project.",
    features: ["6,527 sqm plot", "Zoning 25/50", "Open natural view", "10 minutes from Batroun", "Perfect for bungalows"],
    coverId: "map-kfifane", galleryIds: ["map-kfifane"], pin: [34.212, 35.728]
  },
  {
    slug: "jdabra-sea-view-land", title: "Sea-view land in Jdabra, Batroun", deal: "sale", type: "Land",
    price: 454080, ppsqm: 310, area: 1468, zoning: [20, 40],
    location: "Jdabra", region: "Batroun", facility: "Open sea view",
    summary: "1,468 sqm with an open, unobstructed sea view, three minutes from the beach and the Batroun souks.",
    description: "A 1,468 sqm plot in Jdabra with an open and unobstructed sea view, on a private road next to a public garden. Three minutes from the beach and the Batroun souks. Perfect for a private villa in a prime and peaceful location.",
    features: ["1,468 sqm plot", "Zoning 20/40", "Open and unobstructed sea view", "3 minutes from the beach and Batroun souks", "Next to a public garden", "Private road"],
    coverId: "map-jdabra", galleryIds: ["map-jdabra"], pin: [34.243, 35.698]
  },
  {
    slug: "barbara-beach-land", title: "Beach-access land in Barbara, Jbeil", deal: "sale", type: "Land",
    price: 2268000, ppsqm: 700, area: 3240, zoning: [20, 40],
    location: "Barbara", region: "Jbeil", facility: "Beach access, sea view",
    summary: "3,240 sqm one plot from the beach, with beach access and an open sea view.",
    description: "A 3,240 sqm plot in Barbara, one plot back from the beach, with beach access and an open sea view in a calm area. Five minutes from Batroun.",
    features: ["3,240 sqm plot", "Zoning 20/40", "Beach access", "Open sea view", "Calm area", "5 minutes from Batroun"],
    coverId: "map-barbara", galleryIds: ["map-barbara"], pin: [34.190, 35.642]
  },
  {
    slug: "kfar-abida-villa-permit-land", title: "Land with a villa permit in Kfar Abida", deal: "sale", type: "Land",
    price: 500000, area: 1400, zoning: [25, 50],
    location: "Kfar Abida", region: "Batroun", facility: "Permit for 3 villas",
    summary: "1,400 sqm with a sea view and a permit for three modern villas, five minutes from Batroun.",
    description: "A 1,400 sqm plot in Kfar Abida with an open sea view. It comes with a permit for three modern villas, five minutes from Batroun.",
    features: ["1,400 sqm plot", "Zoning 25/50", "Permit for 3 modern villas", "Sea view", "5 minutes from Batroun"],
    coverId: "map-kfar-abida-permit", galleryIds: ["map-kfar-abida-permit"], pin: [34.230, 35.668], mapLabel: false
  },
  {
    slug: "abrine-sea-view-land", title: "Sea-view land in Abrine, Batroun", deal: "sale", type: "Land",
    price: 340000, ppsqm: 270, area: 1260, zoning: [25, 50],
    location: "Abrine", region: "Batroun", facility: "Open sea view",
    summary: "1,260 sqm with an open sea view, five minutes from Batroun.",
    description: "A 1,260 sqm plot in Abrine with an open sea view, five minutes from Batroun.",
    features: ["1,260 sqm plot", "Zoning 25/50", "Open sea view", "5 minutes from Batroun"],
    coverId: "map-abrine", galleryIds: ["map-abrine"], pin: [34.272, 35.722]
  },
  {
    slug: "jdayel-sea-view-villa", title: "Sea-view villa in Jdayel, Jbeil", deal: "sale", type: "Villa",
    price: 850000, area: 450, land: 1625,
    location: "Jdayel", region: "Jbeil", facility: "3 floors, sea view",
    summary: "A 450 sqm villa on three floors with a sea view, on 1,625 sqm of land.",
    description: "A villa in Jdayel with 450 sqm built on three floors and a sea view, standing on 1,625 sqm of land. Eight minutes to Batroun and eight minutes to Jbeil.",
    features: ["450 sqm built", "1,625 sqm of land", "3 floors", "Sea view", "8 minutes to Batroun", "8 minutes to Jbeil"],
    coverId: "modern-villa", galleryIds: ["modern-villa", "pool-night", "sea-living", "white-kitchen", "soft-bedroom"], pin: [34.170, 35.668], stock: true
  },
  {
    slug: "kfar-abida-slope-land", title: "Sloped sea-view land in Kfar Abida", deal: "sale", type: "Land",
    price: 345000, ppsqm: 190, area: 1794, zoning: [25, 50],
    location: "Kfar Abida", region: "Batroun", facility: "Open sea view",
    summary: "1,794 sqm of sloped land with an open sea view, next to a public garden.",
    description: "A 1,794 sqm sloped plot in Kfar Abida with an open sea view, next to a public garden in a calm area.",
    features: ["1,794 sqm plot", "Zoning 25/50", "Sloped land", "Open sea view", "Next to a public garden", "Calm area"],
    coverId: "map-kfar-abida-slope", galleryIds: ["map-kfar-abida-slope"], pin: [34.222, 35.676]
  },
  {
    slug: "batroun-souks-land", title: "Sea-view land near the Batroun souks", deal: "sale", type: "Land",
    price: 295000, area: 943, zoning: [25, 50],
    location: "Batroun", region: "Batroun", facility: "Open sea view",
    summary: "943 sqm with an open sea view, six minutes from the souks.",
    description: "A 943 sqm plot in Batroun with an open sea view, six minutes from the old souks.",
    features: ["943 sqm plot", "Zoning 25/50", "Open sea view", "6 minutes from the souks"],
    coverId: "map-batroun-souks", galleryIds: ["map-batroun-souks"], pin: [34.254, 35.664]
  },
  {
    slug: "hasroun-valley-view-land", title: "Qadisha valley-view land in Hasroun", deal: "sale", type: "Land",
    price: 842100, ppsqm: 70, area: 12030, zoning: [20, 40],
    location: "Hasroun", region: "Bsharri", facility: "Qadisha valley view",
    summary: "12,030 sqm with an open view over the Qadisha valley and water inside the land.",
    description: "A 12,030 sqm plot in Hasroun, Bsharri district, with an open view over the Qadisha valley. The land is road accessible and has water available inside it. A peaceful, prime location in the heart of nature, perfect for a residential project, bungalows or a private home.",
    features: ["12,030 sqm plot", "Zoning 20/40", "Open Qadisha valley view", "Water available inside the land", "Road accessible", "Perfect for a residential project, bungalows or a private home"],
    coverId: "map-hasroun", galleryIds: ["map-hasroun"], pin: [34.243, 35.983]
  },
  {
    slug: "batroun-open-view-land", title: "Open-view land five minutes from Batroun", deal: "sale", type: "Land",
    price: 270000, area: 2606, zoning: [25, 50],
    location: "Batroun", region: "Batroun", facility: "Open view",
    summary: "2,606 sqm with an open view, five minutes to Batroun.",
    description: "A 2,606 sqm plot with an open view, five minutes to Batroun. Perfect for a residential project, bungalows or villas.",
    features: ["2,606 sqm plot", "Zoning 25/50", "Open view", "5 minutes to Batroun", "Perfect for a residential project, bungalows or villas"],
    coverId: "map-batroun-open", galleryIds: ["map-batroun-open"], pin: [34.262, 35.690], mapLabel: false
  },
  {
    slug: "kfar-abida-building", title: "Sea-view building in Kfar Abida", deal: "sale", type: "Building",
    price: 330000, area: 381, land: 462,
    location: "Kfar Abida", region: "Batroun", facility: "3 floors, shell and core",
    summary: "A three-floor shell-and-core building with an open sea view: 381 sqm built on 462 sqm of land.",
    description: "A building for sale in Kfar Abida, Batroun: 381 sqm built over three floors on 462 sqm of land, delivered shell and core with an open sea view.",
    features: ["381 sqm built", "462 sqm of land", "3 floors", "Shell and core", "Open sea view"],
    coverId: "brick-duplex", galleryIds: ["brick-duplex"], pin: [34.236, 35.662], mapLabel: false, stock: true
  },
  {
    slug: "brisat-agricultural-land", title: "Agricultural land in Brisat, Bsharri", deal: "sale", type: "Land",
    price: 328000, ppsqm: 20, area: 16400, buildRatio: 5,
    location: "Brisat", region: "Bsharri", facility: "Fruit trees, open view",
    summary: "16,400 sqm of agricultural land with fruit trees and an open view.",
    description: "A 16,400 sqm agricultural plot in Brisat, Bsharri, planted with apple, cherry and pear trees that are already bearing fruit, with an open view. Ideal for a bungalow project, a private summer house or a farming project.",
    features: ["16,400 sqm plot", "Agricultural land", "Apple, cherry and pear trees in fruit", "Building ratio 5%", "Open view", "Ideal for bungalows, a summer house or a farming project"],
    coverId: "map-brisat", galleryIds: ["map-brisat"], pin: [34.235, 35.925]
  }
];

window.VP_CONTACT = {
  phone: { display: "+961 71 961 064", wa: "96171961064" },
  instagram: [{ handle: "vesta.properties.lb", url: "https://instagram.com/vesta.properties.lb" }]
};
