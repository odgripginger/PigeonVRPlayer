# Rosetta Studios website

Static HTML and CSS for Rosetta Studios and PigeonVR Player.

- [Rosetta Studios](https://rosettaindia.com/)
- [PigeonVR Player](https://rosettaindia.com/PigeonVRPlayer)
- [PigeonVR Player Privacy Policy](https://rosettaindia.com/PigeonVRPlayer/privacy)

Netlify publishes the repository root from main without a build step. The root index.html is the publisher homepage. Edit the app and policy pages in PigeonVRPlayer/. The _redirects file defines the extensionless app routes and preserves the old root policy links.

The homepage trailer uses `netlify/functions/pigeonvr-trailer.mjs` to resolve Meta’s temporary MP4 URL from the PigeonVR Player listing. Use `netlify dev` for local playback. The player links to the store if the trailer cannot load.

## Theater creation guide

Edit `PigeonVRPlayer/architect.txt`, increase the integer in its final `Guide revision N` line for each prompt change, run `python render_architect.py` and commit both the text and the refreshed static HTML. The public [guide](https://rosettaindia.com/PigeonVRPlayer/architect) works without JavaScript. Keep the section headings in sync with the renderer and retain the opening title, key marker names and final import instructions for Quest validation. The app keeps the highest valid revision among the bundled guide and its downloads. Equal revisions must have identical text. Keep `PigeonVRPlayer/theater-reference-config.json` in sync with the app asset when the reference setup changes.
