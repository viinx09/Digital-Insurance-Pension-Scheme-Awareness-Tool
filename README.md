<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/5c2fdbf7-d07c-436b-99b1-827689bf8122

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy [.env.example](.env.example) to `.env` and set `GEMINI_API_KEY` to your Gemini API key
3. Run the app:
   `npm run dev`

## Install on a phone

The site can be installed as a Progressive Web App (PWA) from a secure HTTPS deployment:

- **Android APK:** Open the site in an Android browser, tap **Download Android APK**, then open `Suraksha-Setu.apk` from Downloads and confirm **Install**. Android may ask you to allow installs from that browser.
- **Android PWA:** Open the site in Chrome and choose **Install app** or **Add to Home screen** from the browser menu.
- **iPhone/iPad:** Open the site in Safari, tap **Share**, then choose **Add to Home Screen**.

The APK is a debug build and requires an internet connection. The PWA shell can open offline after it has loaded once, but live AI and server-backed features require an internet connection. PWA installation does not require an app-store developer account.

The website serves the downloadable APK from `downloads\suraksha-setu.apk`; it is kept outside the Vite public assets so Android builds do not bundle a copy of the APK inside themselves.

The app icon and website wordmark use a shield-shaped double-S emblem with a family motif and navy, blue, saffron, and green accents. The wordmark reads “SURAKSHA SETU INDIA” without a tagline.

## Build the Android APK

Install Java and the Android SDK, then from the project root run:

```powershell
npm install
npm run build
node .\node_modules\@capacitor\cli\bin\capacitor sync android
Set-Location android
.\gradlew.bat assembleDebug
```

The debug APK is written to `android\app\build\outputs\apk\debug\app-debug.apk`. This APK opens the hosted Suraksha Setu site, so it needs an internet connection.

## Deploy on Render

This app requires a Node.js host for its Express API and live WebSocket features; GitHub Pages only serves static files.

1. Push this repository to GitHub.
2. In Render, create a new Blueprint and select this repository. Render uses [render.yaml](render.yaml) to build and start the app.
3. Enter your Gemini API key when prompted for `GEMINI_API_KEY`. Keep it in Render's environment settings; do not commit it.
4. Review Render's Starter plan pricing and confirm the paid service.
5. Open the service URL shown by Render after deployment completes.
