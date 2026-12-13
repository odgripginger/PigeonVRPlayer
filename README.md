# Rosetta Studios website

Static HTML and CSS for Rosetta Studios and PigeonVR Player.

- [Rosetta Studios](https://rosettaindia.com/)
- [PigeonVR Player](https://rosettaindia.com/PigeonVRPlayer)
- [PigeonVR Player Privacy Policy](https://rosettaindia.com/PigeonVRPlayer/privacy)

Netlify publishes the repository root from main without a build step. The root index.html is the publisher homepage. Edit the app and policy pages in PigeonVRPlayer/. The _redirects file defines the extensionless app routes and preserves the old root policy links.

The homepage trailer uses `netlify/functions/pigeonvr-trailer.mjs` to resolve Meta’s temporary MP4 URL from the PigeonVR Player listing. Use `netlify dev` for local playback. The player links to the store if the trailer cannot load.
