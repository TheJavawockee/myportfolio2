# The Javawockee React site

The React version of the portfolio homepage. It uses Vite and keeps the existing images, audio, and standalone mini-games in the parent `MyWebsite` folder.

## Run locally

From this folder, run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Node.js and npm are required.

## Production build

```bash
npm run build
npm run preview
```

The built site is written to `dist`. Vite copies the files from the parent website folder into the build output so image, music, and mini-game links continue to work after deployment. Deploy the contents of `dist` as the site root.

The feedback panel is an honest placeholder until a form service or contact address is configured. Music starts only after the visitor presses Play.
