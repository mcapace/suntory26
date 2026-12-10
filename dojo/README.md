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

## Images are interim

Everything in `dojo/assets/img` was lifted from the wireframe PDF (and the serve tiles from Don's
screenshot), so it is low resolution: the mosaic and strip photos are 220–670px wide. Replace them from
`Images.zip` (494 MB, Eleni's Drive) keeping the same file names. Not yet in: the brand logo row under
the Craft section (Yamazaki, Hakushu, Hibiki, Toki, Roku, Haku).

## To confirm

- Footer legal line is carried over from the September feature.
- Julia Momosé has no title in the copy doc; Jim Meehan's title appears only on the Toki page.
