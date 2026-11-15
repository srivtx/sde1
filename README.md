# SDE1 Prep Checklist (installable app)

An offline-ready web app: the SDE1 checklist, Key problems, first-principles lessons,
beginner Python solutions and quizzes.

## Put it online with GitHub Pages (free, about 5 minutes)

1. Create a new public repository on GitHub, for example `sde1`.
2. Upload every file in this folder (keep the `icons` folder as it is).
3. In the repository, open **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. After a minute it is live at `https://srivtx.github.io/sde1/`.

## Install it

- **Android (Chrome):** open the link, tap the menu, then **Install app** or **Add to Home screen**.
- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.
- **Laptop (Chrome or Edge):** click the install icon at the right end of the address bar.

It works offline after the first visit.

## Updating

Change any file, then edit `sw.js` and bump `VERSION` (for example `sde1-prep-v2`).
Without that bump, installed copies keep showing the old version.

## Notes

- Your ticks are saved on each device separately (browser storage). They do not sync.
- It needs HTTPS to install. GitHub Pages gives you that automatically.
