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

Full resolution, from the Drive folder "Images": the Chief Blender photo (`chief-blender.jpg`), two
Dojo in Practice shots (`practice-detail.jpg`, `practice-nose.jpg`), the Haku serve photo
(`serve-haku.jpg`) and the four serve kanji icons (`icon-*.png`, white on transparent, behind each
serve page title).

Still interim, lifted from the wireframe PDF (and the Toki, Hibiki and Roku serve tiles from Don's
screenshot), so low resolution: everything else in `dojo/assets/img`. The sources are in the Drive
folder but are 14-54 MB each, over the 10 MB the Drive connector allows: `Homepage-1 Header.png`,
`Homepage-2.jpg`, `Homepage-Dojo1`-`6.jpg`, `Homepage-DojoinPractice2`-`5`, `7`, `8.jpg`,
`Homepage-Footer.jpg`, `Serves-Toki-Highball.jpg`, `Serves-Hibiki-Rocks.jpg`,
`Serves-Roku-Gin-Fizz.jpg`. Replace keeping the same file names.

The six brand logos (`logo-*.png`) are rendered from the wireframe's vector art at 600 dpi and sit on
the page with `mix-blend-mode: multiply`.

## To confirm

- Footer legal line is carried over from the September feature.
- Julia Momosé has no title in the copy doc; Jim Meehan's title appears only on the Toki page.
