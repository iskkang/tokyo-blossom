# Tokyo Blossom — Official one-page site

A static, mobile-first one-page website for **Tokyo Blossom** (荻窪の看板のない隠れ家バー / hidden bar in Ogikubo, Tokyo).
Japanese by default with a **JP / EN** toggle. No build step, no dependencies except Google Fonts.

```
tokyo-blossom-site/
├── index.html
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── favicon.svg
    └── img/            (web-optimised photos, 900px and 1200px wide JPEG)
```

## Preview locally

```sh
cd tokyo-blossom-site
python3 -m http.server 8000
# open http://localhost:8000
```

`index.html` also opens directly from the file system; Google Fonts simply falls back to the system serif when offline.

## Sections

1. **Hero** — name, 荻窪の看板のない隠れ家バー, hours, walk time, Google Maps / Instagram buttons.
2. **Concept** — why there is no sign, ten seats at the counter, music requests.
3. **Music Request** — three steps: tell us the song, it plays, stay with your glass.
4. **Gallery** — six photographs, lightbox with keyboard and swipe support.
5. **Access** — address, hours, walking directions, "this is the door" note, Google Maps button.
6. **Footer** — address, hours, Instagram.

## Facts used (and where they come from)

| Item | Value on the site | Source |
|---|---|---|
| Name | Tokyo Blossom / Tokyo Blossom Bar | Google Maps listing, Instagram @tokyoblossombar |
| Address | 〒167-0032 東京都杉並区天沼3-12-1 | Google Maps listing |
| Hours | 20:00 – 26:00（毎日 / Daily） | Instagram bio（20:00–26:00 年中無休）, adopted per the owner's instruction (updated 2026-12-06) |
| Access | 荻窪駅 徒歩7分 | Instagram bio / Google Maps |
| Seats | カウンター10席 | Instagram bio（10席の小さなバー） |
| Music | カウンターで聴きたい曲をリクエスト | Instagram bio / captions |
| Maps link | https://maps.google.com/?cid=2809325128393209311 | Google Maps listing |
| Instagram | https://www.instagram.com/tokyoblossombar/ | Instagram |

**Deliberately omitted** (not verified): prices, table charge, phone number, reservation policy, menu items, holidays.

> ℹ️ **Hours:** the Instagram bio says **20:00–26:00 (年中無休)**. The earlier draft used the Google Business Profile's 20:00–24:00; on 2026-12-06 the site was changed to **20:00 – 26:00** everywhere (hero, facts strip, Access table, footer, meta description, JSON-LD `closes: "02:00"`). The Google Business Profile itself still shows 20:00–24:00 and may need updating separately.

## Photography

Selected from the store's own photos in `attachments/2026-12-06/` after reviewing all 36 files (30 unique after de-duplication):

| Site slot | File |
|---|---|
| Hero / gallery 06 (wide) | `IMG_3900` (counter, yellow chairs, pendant lights) |
| Concept | `IMG_3895` (counter wood, glass, painting) |
| Music Request | `IMG_3896` (pour into three glasses) |
| Gallery 01–05 | `IMG_3897` (cocktails), `IMG_3901` (frosted glasses), `IMG_3898` (seat & candle), `IMG_3899` (lamp & record sleeve), `IMG_3894` (the door) |
| Access | `IMG_3894` (the door, again — that is the point of the section) |

Photos with people's faces (`IMG_3887`, `IMG_4052`, `IMG_4055`) and the text-overlay Instagram cards (`IMG_4031`–`IMG_4038`) were left out.

## Notes for deployment

- Deployed at **https://iskkang.github.io/tokyo-blossom/** (GitHub Pages, branch `main`, path `/`). `og:image`, `og:url`, `canonical`, `twitter:image` and the favicon use that absolute URL.
- Page-relative asset paths still work unchanged if the site is moved to another root or subpath (only the absolute meta URLs would need editing).
- `index.html` includes `BarOrPub` JSON-LD (name, address, opening hours, Instagram, map) — update the hours if they change.
- Analytics, reservation links or a phone number can be added once confirmed.
- Page weight: ~2.9 MB total, images lazy-loaded except the hero.

## Interactions

- JP/EN toggle swaps every string in place (innerHTML swap, `<html lang>` and `<title>` updated, choice remembered in `localStorage`).
- Sticky header turns solid after 40px of scroll.
- Reveal-on-scroll via IntersectionObserver, disabled under `prefers-reduced-motion`.
- Lightbox: click/tap, ← → keys, Esc, swipe, focus returned to the thumbnail on close.
