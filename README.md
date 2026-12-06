# Zied Lasram

Official website for the artist Zied Lasram. Two pages, French and English, served by GitHub Pages.

## Pages

- `index.html` — home, current exhibition, contact
- `exhibitions.html` — biography, exhibitions, publications and sources

The contact item in the menu scrolls to the contact section on the homepage. “Exhibiting at” scrolls to the Tobian Art Gallery section.

## Adding a photograph

Save the file under the name already set in `content/images.js`. The page picks it up without any other change. Until the file exists, a homepage frame stays empty and labelled. An optional frame, used for exhibitions and sources, stays hidden.

Do not point the catalogue at an image you do not have permission to publish. No image is downloaded from another site by this project.

| Key | File | Where it appears |
| --- | --- | --- |
| `hero` | `assets/images/hero/hero.jpg` | Homepage opening |
| `plate1` | `assets/images/artworks/plate-01.jpg` | Large plate |
| `plate2` | `assets/images/artworks/plate-02.jpg` | Left of the pair |
| `plate3` | `assets/images/artworks/plate-03.jpg` | Right of the pair |
| `compassion` | `assets/images/artworks/compassion.jpg` | Source entry for the work |
| `djerbahood` | `assets/images/djerbahood/erriadh.jpg` | Djerbahood source |
| `avatars` | `assets/images/exhibitions/avatars-2009.jpg` | 2009 entry |
| `kairos` | `assets/images/exhibitions/kairos-2016.jpg` | 2016 Kalysté entry |
| `basel` | `assets/images/exhibitions/bale-2016.jpg` | Basel entry |
| `jaou` | `assets/images/exhibitions/jaou-2018.jpg` | 2018 entry |
| `calliste` | `assets/images/exhibitions/calliste-2023.jpg` | 2023 entry |
| `kapitalis` | `assets/images/press/kapitalis-bale-2016.jpg` | Kapitalis source |
| `webdo` | `assets/images/press/webdo-calliste-2023.jpg` | Webdo source |

Captions have a French and an English line. Leave a line empty if there is nothing to say. The Djerbahood credit is already filled in.

## Adding a source or an exhibition

Copy an `<article class="entry">` or an `<article class="reference">` in `exhibitions.html`. Write both languages: a `lang-fr` span and a `lang-en` span. Link only a page that is actually about the artist or the event.

## Arabic, later

The layout uses logical properties, so a right-to-left language can be added without rebuilding the pages. Add `lang-ar` spans beside the French and English ones, allow `ar` in the small script at the top of each page, and set `dir` to `rtl` when that language is active.

## Publishing

GitHub Pages serves this folder as it is. There is no build step. A `.nojekyll` file is included so Pages will not ignore the folders. The address is https://mayalasram.github.io/zied-lasram/
