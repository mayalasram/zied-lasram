# Zied Lasram

Official website for the artist Zied Lasram. Two pages, French and English, served by GitHub Pages.

## Pages

- `index.html` — home, current exhibition, contact
- `exhibitions.html` — biography, exhibitions, publications and sources

The contact item in the menu scrolls to the contact section on the homepage. “Exhibiting at” scrolls to the Tobian Art Gallery section.

## Adding a photograph

Upload the file with its original filename. Then set `src` in `content/images.js` to that exact path. Do not rename the photograph to match an old name. Until the file exists, a homepage frame stays empty. An optional frame, used for exhibitions and sources, stays hidden.

Do not point the catalogue at an image you do not have permission to publish. No image is downloaded from another site by this project.

| Key | Where it appears |
| --- | --- |
| `hero` | Homepage opening |
| `plate1` | Large plate |
| `plate2` | Left of the pair |
| `plate3` | Right of the pair |
| `compassion` | Source entry for the work |
| `djerbahood` | Djerbahood source |
| `avatars` | 2009 entry |
| `kairos` | 2016 Kalysté entry |
| `basel` | Basel entry |
| `jaou` | 2018 entry |
| `calliste` | 2023 entry |
| `kapitalis` | Kapitalis source |
| `webdo` | Webdo source |

## Adding a source or an exhibition

Copy an `<article class="entry">` or an `<article class="reference">` in `exhibitions.html`. Write both languages: a `lang-fr` span and a `lang-en` span. Link only a page that is actually about the artist or the event.

## Arabic, later

The layout uses logical properties, so a right-to-left language can be added without rebuilding the pages. Add `lang-ar` spans beside the French and English ones, allow `ar` in the small script at the top of each page, and set `dir` to `rtl` when that language is active.

## Publishing

GitHub Pages serves this folder as it is. There is no build step. A `.nojekyll` file is included so Pages will not ignore the folders. The address is https://mayalasram.github.io/zied-lasram/
