# Temple photographs

Put real photographs of Sri Rajarajeswara Swamy Temple here, then point to them
from `data/temple.ts`. Until a photograph is supplied, the site draws devotional
line art in its place — it never shows another temple's photograph as if it were
this one.

## Folders

| Folder       | What goes here                                          |
| ------------ | ------------------------------------------------------- |
| `hero/`      | The wide banner photograph at the top of the page       |
| `temple/`    | General photographs of the temple and its grounds       |
| `deities/`   | The main deity and the sub-shrines                      |
| `gallery/`   | Everything shown in the Temple Gallery                  |
| `festivals/` | Festival and event photographs                          |

## Adding a photograph

1. Copy the image file into the right folder above.
2. Open `data/temple.ts`.
3. Find the matching entry and replace `image: null` with the file path and a
   short description in both languages:

```ts
image: {
  src: "/images/gallery/temple-exterior.jpg",
  alt: {
    en: "The temple gopuram seen from the main entrance",
    te: "ప్రధాన ద్వారం నుండి కనిపించే ఆలయ గోపురం",
  },
},
```

The `alt` text is read aloud to visitors using a screen reader, so describe
what is actually in the photograph.

For the hero banner, set the `heroImage` field on the `temple` object the same
way. To add a gallery tile that does not exist yet, copy an entry in
`gallerySlots` and give it a new `id`.

## Guidance on the files themselves

- **Format**: JPEG for photographs, or WebP if you have it.
- **Size**: roughly 2000px wide for the hero, 1600px for gallery photographs.
  Larger files only slow the page down on mobile networks.
- **Filenames**: lowercase with hyphens, e.g. `temple-exterior-morning.jpg`.

Images are optimised, resized and lazily loaded automatically — no other
changes are needed.
