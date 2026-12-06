# Academic Profile

A multi-page academic website for graduate applications, based on `CV.tex`. The interface and
navigation are adapted from the MIT-licensed academic homepage of
[Khanh Quoc Tran](https://github.com/khanhtq29vn/khanhtq29vn.github.io). The site uses semantic
HTML, one shared stylesheet, and a small amount of vanilla JavaScript. There is no build step,
package manager, framework, CDN, or external font request.

## Pages

- `index.html` — About: biography, research directions, education, and selected publications
- `publications.html` — all journal articles and conference papers, with filters and abstracts
- `experience.html` — research and industry experience
- `honors.html` — honors, awards, and skills

Each page is independently addressable and works without JavaScript. Old single-page section links
such as `/#publications` are forwarded to the matching page by `assets/site.js`.

## Features

- Sticky academic header with persistent navigation and a dark/light theme toggle
- Persistent profile rail with the local photograph, contact links, and CV
- Reference-style section bars, publication lists, abstract drawers, and year groups
- Publication keyword filter and journal/conference filter pills
- Site-wide search dialog (`Ctrl`/`Cmd` + `K`) across pages, publications, and sections
- Click-to-copy email address, print action, and previous/next page links
- Responsive desktop and mobile layouts
- No-JS fallback: navigation works and all abstracts are visible
- Content Security Policy restricted to same-origin assets

The **CV** link and **Download CV** button open the PDF in `assets/`.

## Design attribution and license

The visual design and interaction patterns are adapted from
[khanhtq29vn/khanhtq29vn.github.io](https://github.com/khanhtq29vn/khanhtq29vn.github.io),
Copyright (c) 2026 Khanh Quoc Tran, released under the MIT License.

The upstream MIT notice is preserved in [`LICENSE`](LICENSE), and attribution is also shown in the
site footer. All biographical text, the photograph, the CV, publication metadata, and other personal
content belong to Nguyen Luong Gia Bao and are not licensed for reuse.

## GitHub Pages

After enabling GitHub Pages from the `main` branch and `/ (root)`, the site is available at:

https://giabao3107.github.io/

## Local preview

From this directory:

```sh
python -m http.server 8765
```

Then open <http://127.0.0.1:8765/>.

## Files

- `index.html`, `publications.html`, `experience.html`, `honors.html` — page content
- `assets/site.css` — shared design system and responsive styles
- `assets/site.js` — theme, search, abstract drawers, filters, and legacy-anchor forwarding
- `LICENSE` — MIT notice and personal-content boundary
- `favicon.svg` — site icon
- `assets/photo.jpg` — profile photograph
- `assets/Gia-Bao-Nguyen-CV.pdf` — downloadable curriculum vitae
