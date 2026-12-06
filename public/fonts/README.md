# Bundled typefaces

Latin WOFF2 files were copied from the official Fontsource packages at version 5.3.0: `@fontsource/space-grotesk`, `@fontsource/inter` and `@fontsource/jetbrains-mono`. Their license texts are retained beside the fonts. No font is downloaded from Google during a visit.

The Next local-font loader in `src/app/layout.tsx` supplies preload hints and CSS variables. Updating the files requires preserving their applicable licenses and checking layout and performance again.
