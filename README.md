# ZENYA HUB

Premium Dark + Purple all-in-one browser toolkit. Built with plain HTML, CSS and JavaScript for GitHub Pages.

## Features
- 30 browser tools across Developer, Network, Text, Security, Productivity, Converter and Design.
- Search, category filters, A–Z sorting and favorites.
- Local notes and to-do list using `localStorage`.
- Responsive sidebar and modal tool interface.
- Smooth CSS motion, hover states, animated hero and reduced-motion support.
- No build step and no server required.

## Deploy to GitHub Pages
1. Create a new GitHub repository, for example `zenya-hub`.
2. Upload `index.html`, `README.md`, and the entire `assets` folder. Keep the folder structure unchanged.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your site will be available at `https://YOUR-USERNAME.github.io/zenya-hub/`.

For a user site repository named `YOUR-USERNAME.github.io`, the URL is `https://YOUR-USERNAME.github.io/`.

## Important notes
- GitHub Pages hosts static files only. This project deliberately has no backend, database or secret API keys.
- Most tools run locally in the browser. DNS and QR tools use public external services; the IP lookup calls `api.ipify.org`. Those tools require an internet connection and depend on the external providers.
- Notes, tasks, favorites and theme preference are stored in the current browser only. They do not sync between devices and may be lost if browser site data is cleared.
- Do not enter sensitive passwords into the strength checker. It is only a simple local estimate.
- Use a modern browser and serve the site over HTTPS (GitHub Pages does this automatically).
