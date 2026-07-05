# Build the AJMANFIX APK in the cloud (no local setup)

This project ships with a GitHub Actions workflow that builds a **debug APK**
you can install on your Android phone. No Android Studio required.

## One-time setup (~5 minutes)

1. Create a free GitHub account: https://github.com/join
2. Create a new **empty** repository (e.g. `ajmanfix-mobile`). Keep it private if you prefer.
3. On your PC, upload this whole `ajmanfix-mobile` folder to the repo:
   - Easiest: on the new empty repo page, click **"uploading an existing file"**,
     drag the entire folder contents in, and click **Commit changes**.
   - Or via git:
     ```bash
     cd ajmanfix-mobile
     git init && git add . && git commit -m "initial"
     git branch -M main
     git remote add origin https://github.com/<you>/ajmanfix-mobile.git
     git push -u origin main
     ```

## Build the APK

1. Open your repo on GitHub → **Actions** tab.
2. If prompted, click **"I understand my workflows, enable them"**.
3. Click **"Build Android APK"** in the left sidebar → **Run workflow** → **Run workflow** (green button).
4. Wait ~6–10 minutes. When the run turns green, open it.
5. Scroll to **Artifacts** at the bottom → download **`ajmanfix-debug-apk`** (a zip).
6. Unzip it → you get `app-debug.apk`.

## Install on your Android phone

1. Email / WhatsApp / USB-copy `app-debug.apk` to your phone.
2. Tap the file. Android will ask to allow installs from this source → **Allow**.
3. Install → open **AJMANFIX**.

## Rebuilding after code changes

Any push to `main` automatically rebuilds the APK. Or click **Run workflow** again.

## Notes

- This is a **debug** APK — perfect for personal testing.
- For the Play Store you need a **release** APK signed with a keystore.
  See `README-DEPLOYMENT.md` for the release-signing steps.
- Before your first build, remember to paste your Apps Script URL into
  `src/lib/config.ts` (`CONFIG_ENDPOINT`), otherwise the app will use the fallback number.
