# Source images

These JPGs are the working originals for the optimised WebP files in
`public/images/`. They are **not** served by the website and should not be
linked from components.

`scripts/prepare-images.mjs` reads from this folder, crops/resizes each file,
writes WebP output to `public/images/`, refreshes
`src/content/image-placeholders.json` and rebuilds `public/og.jpg`.

Run it with:

```bash
npm run images
```

The source filenames, crop boxes, output widths and quality settings are listed
in the script. Full attribution and licence details are in `CREDITS.md` at the
project root.
