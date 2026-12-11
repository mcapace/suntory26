# The House of Suntory DOJO — Whisky Advocate digital special feature

Second Suntory feature, built from Eleni's wireframe (`SGS Dojo-Digital-1123.pdf`) and copy doc
(`Suntory-Digital Dojo Copy.docx`), both sent 11/23. Lives under `/dojo` so the September feature at
the site root is untouched.

| Page | File |
| --- | --- |
| Homepage | `dojo/index.html` |
| The Toki Highball | `dojo/serves/toki-highball.html` |
| Hibiki on the Rocks | `dojo/serves/hibiki-on-the-rocks.html` |
| The Roku Gin Fizz | `dojo/serves/roku-gin-fizz.html` |
| The Haku Martini | `dojo/serves/haku-martini.html` |

Plain static HTML and CSS, one small script for scroll reveals. Fonts and the Whisky Advocate logo are
shared with the root site (`/assets`). Paths are root-absolute (`/dojo/...`) because `cleanUrls` serves
the homepage at `/dojo` with no trailing slash.

## Where it departs from the wireframe

The four signature serves are the hero (Don's 12/4 note), as a 2×2 grid that links to the serve pages,
in place of the group bottle shot. The separate "Suntory Serves" row lower down is therefore gone and
the nav's "The Serves" jumps to the hero grid.

## Images

All photography is from the full-resolution originals in the Drive folder "Images", resized for the
web (1000-2400px wide) into `dojo/assets/img`. The four serve tiles (`serve-*.jpg`) are crops of the
portrait `Serves-*.jpg` studio shots. The serve kanji icons (`icon-*.png`) are white on transparent
and sit behind each serve page title.

The six brand logos (`logo-*.png`) are rendered from the wireframe's vector art at 600 dpi and sit on
the page with `mix-blend-mode: multiply`.

## To confirm

- Footer legal line is carried over from the September feature.
- Julia Momosé has no title in the copy doc; Jim Meehan's title appears only on the Toki page.

## Domain

The feature's public address is https://houseofsuntory.whiskyadvocate.com. That host shows this folder at
its root: `middleware.js` (repo root) rewrites `/` to `/dojo`, and `vercel.json` maps `/serves/<slug>` to
`/dojo/serves/<slug>` and redirects `/dojo...` URLs on that host to the short form. The pages also still
work at `suntorytime.whiskyadvocate.com/dojo`.

## Fonts

Headings use PP Hatton Medium (`dojo/assets/fonts/PPHatton-Medium.woff2`, supplied by Shanken Creative Group).
Body copy is specified as Omnes from Adobe Fonts. The stylesheet already asks for `omnes-pro` first; it shows
Jost until an Adobe Fonts web project link (`<link rel="stylesheet" href="https://use.typekit.net/XXXXXXX.css">`)
is added to the page head.
