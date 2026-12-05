# SAFS AI Auto Extractor — No Login Version

No admin panel, no user login, no password. The GitHub Pages dashboard opens directly.

## Files
- `public/` — upload these files to the GitHub repository root for GitHub Pages.
- `agent/` — run this local helper on your Windows computer. GitHub Pages cannot directly control your PC's Chrome.

## Publish website
1. Create a public GitHub repository named `SAFS-AI-AUTO-EXTRACTOR`.
2. Upload all files inside `public/` to the repository root.
3. GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.

## Run Windows Chrome helper
Install Node.js LTS and Chrome. Open CMD in the `agent` folder:
```bat
npm install
npm start
```
Then visit the published GitHub Pages website. Click Connect Local Agent, then Open Chrome / Paytm.
Complete your own sign-in, OTP and CAPTCHA manually.

## Important
- CSS selectors on the dashboard are placeholders; configure them for the visible fields on a permitted page. They are not verified Paytm selectors.
- This is a starter framework, not a verified Paytm integration. Confirm Paytm's terms permit this automation before use.
- Only process your own numbers or customer numbers with permission. Do not collect other people's private details without authorization.
- Keep the `agent/.safs-profile` folder private; it contains your browser session.
- Do not upload the `agent` folder or browser profile to GitHub.
