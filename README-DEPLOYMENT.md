# AJMANFIX Mobile App — Full Deployment Guide

Cross-platform mobile app (Android + iOS) built with **Capacitor + React + Vite**.
- Admin changes the phone/WhatsApp number in a Google Sheet — every installed app picks it up on next launch (no re-publish).
- Booking form → opens WhatsApp with prefilled details to the admin number → also logs the lead to the same Google Sheet.

---

## 1. What you need (one-time)

| Item | Cost | Required for |
|---|---|---|
| Node.js 18+ and npm | Free | Building the app |
| Android Studio | Free | Android build & signing |
| **Google Play Console** account | **$25 one-time** | Publishing to Play Store |
| Xcode (Mac) OR **Codemagic / EAS Build** (cloud Mac) | Free / from ~$0 | Building the iOS `.ipa` |
| **Apple Developer Program** | **$99/year** | Publishing to App Store |
| Google account | Free | Sheet + Apps Script backend |

You said you don't have the developer accounts yet — sign up here when ready:
- Play Console: https://play.google.com/console/signup
- Apple Developer: https://developer.apple.com/programs/enroll/

---

## 2. Set up the backend (5 minutes)

1. Create a new Google Sheet. Copy its ID from the URL:
   `https://docs.google.com/spreadsheets/d/`**`THIS_LONG_ID`**`/edit`
2. In the Sheet: **Extensions → Apps Script**.
3. Delete the default code and paste the contents of `google-apps-script/Code.gs`.
4. Replace `PASTE_YOUR_SHEET_ID_HERE` with your Sheet ID.
5. **Deploy → New deployment → Type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, authorize when asked.
6. Copy the **Web app URL** (ends with `/exec`).
7. Open `src/lib/config.ts` and paste it into `CONFIG_ENDPOINT`.
8. In the Sheet, open the **Config** tab (auto-created on first request), set cell **A2** = your active phone number (digits only, with country code, e.g. `971501234567`). Cell **B2** = WhatsApp (same or different).

**To change the number later:** just edit `Config!A2`. All installed apps update on next launch.

**Leads:** every booking is appended to the **Leads** tab automatically.

---

## 3. Install & run locally (dev preview in browser)

```bash
cd ajmanfix-mobile
npm install
npm run dev
```

Open `http://localhost:5173` — you can test the whole UI in a browser.

---

## 4. Build the Android app

```bash
npm run build
npx cap add android          # first time only
npx cap sync android
npx cap open android         # opens Android Studio
```

Inside **Android Studio**:
1. Wait for Gradle sync to finish.
2. Menu **Build → Generate Signed App Bundle / APK → Android App Bundle (.aab)**.
3. Create a **new keystore** the first time — **save this file + password safely; you need the same key for every future update**.
4. Choose **release** build variant → Finish.
5. Output: `android/app/release/app-release.aab` — this is what you upload to Play Store.

### App icon & splash (optional but recommended)
Put a 1024×1024 PNG at `resources/icon.png` and a 2732×2732 PNG at `resources/splash.png`, then:
```bash
npx @capacitor/assets generate
```

---

## 5. Build the iOS app

**Requires a Mac** (or a cloud Mac service like Codemagic / EAS Build).

```bash
npm run build
npx cap add ios              # first time only
npx cap sync ios
npx cap open ios             # opens Xcode
```

Inside **Xcode**:
1. Select the **App** target → **Signing & Capabilities** → tick **Automatically manage signing** → choose your **Team** (from Apple Developer account).
2. Set a unique **Bundle Identifier** if the default is taken (e.g. `ae.ajmanfix.app`).
3. Menu **Product → Archive**.
4. When Archive completes, **Organizer** opens → **Distribute App → App Store Connect → Upload**.

No Mac? Push the project to GitHub and use **Codemagic** (free tier) — pick the "Capacitor iOS" workflow, upload your Apple certificates, and it builds + uploads the `.ipa` for you.

---

## 6. Submit to Google Play (Android)

1. Go to https://play.google.com/console → **Create app**.
2. Fill: app name (AJMANFIX), default language, app/game, free/paid.
3. Complete the required sections in the left sidebar:
   - **App content**: privacy policy URL, ads, data safety, target audience.
   - **Store listing**: short + full description, 512×512 icon, 2–8 phone screenshots (1080×1920 recommended), a 1024×500 feature graphic.
   - **Main store listing → Countries**: pick UAE (and others).
4. **Production → Create new release** → upload your `.aab` → save → **Review release → Start rollout**.
5. First review usually takes **1–3 days**.

---

## 7. Submit to Apple App Store (iOS)

1. Go to https://appstoreconnect.apple.com → **My Apps → + → New App**.
2. Fill: name, primary language, bundle ID (must match Xcode), SKU.
3. Complete: **App Information**, **Pricing**, **App Privacy** (declare that you collect name/phone for lead handling).
4. **App Store tab** → add: description, keywords, support URL, marketing URL, 6.7" and 6.5" screenshots (from an iPhone 15 Pro Max simulator or real device).
5. Under **Build**, pick the build you uploaded from Xcode/Codemagic (takes ~15 min to appear after upload).
6. **Add for Review → Submit for Review**.
7. Apple review usually takes **24–48 hours**.

### Apple review — common rejections to avoid (already handled in this app)
- ✅ Not a pure webview wrapper — this app has native screens and native WhatsApp/tel integration.
- ✅ Has a working Contact page and privacy-friendly form.
- ⚠️ You **must** provide a working privacy policy URL. Use a free generator or the template below.

### Privacy policy template (put this on your website, then use the URL in both stores)

> AJMANFIX collects your name, phone number, area, service selection and optional notes only to contact you about the service you requested. Data is stored in a private Google Sheet accessible only to AJMANFIX staff, and is shared with WhatsApp only when you tap "Send via WhatsApp". We do not sell or share your data with third parties. Contact: support@ajmanfix.ae to request deletion.

---

## 8. Updating the app later

**Change the phone/WhatsApp number:** edit Google Sheet `Config!A2`. No app update needed.

**Change services, screens, or code:**
1. Edit code.
2. Bump `version` in `package.json` and `versionCode`/`versionName` in `android/app/build.gradle` (Android) and `MARKETING_VERSION`/`CURRENT_PROJECT_VERSION` in Xcode (iOS).
3. `npm run cap:sync`, rebuild in Android Studio / Xcode, upload the new build to Play / App Store Connect.

---

## 9. Project structure

```
ajmanfix-mobile/
├── src/
│   ├── App.tsx              # router + tabbar
│   ├── pages/               # Home, Services, Book, Areas, Contact
│   ├── lib/
│   │   ├── config.ts        # ← paste Apps Script URL here
│   │   ├── whatsapp.ts      # native WhatsApp + tel: helpers
│   │   └── data.ts          # services + Ajman areas
│   └── styles.css
├── google-apps-script/
│   └── Code.gs              # ← paste into script.google.com
├── capacitor.config.ts
├── package.json
└── README-DEPLOYMENT.md     # this file
```

---

## Support checklist before your first store submission

- [ ] Apps Script deployed, URL pasted into `src/lib/config.ts`
- [ ] Sheet `Config!A2` set to real phone number
- [ ] Test booking on your phone → arrives in `Leads` tab AND opens WhatsApp
- [ ] App icon (1024×1024) added → `npx @capacitor/assets generate`
- [ ] Privacy policy URL live
- [ ] Screenshots taken (Android: 1080×1920 ×4, iOS: 6.7" ×4)
- [ ] Keystore (Android) backed up in 2 places
- [ ] Bundle IDs match between Xcode and App Store Connect
