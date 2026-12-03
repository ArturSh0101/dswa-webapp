# Project image generator

The images in `public/images/work/*.webp` are generated mockups (fictional products).
Replace them with real project screenshots or photos when you have them — keep the same file names,
or change the paths in `src/content/site.ts`.

To regenerate (needs Python + Playwright):

```bash
python3 screens.py                       # renders the app screens to PNG
python3 scenes.py /tmp/scenes             # composes laptop/phone scenes (scene-*.png in this folder)
# then export each scene-*.png at the widths listed in the main README as name-{width}.webp
```
