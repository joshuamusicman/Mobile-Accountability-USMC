# USMC CMR Serialized Accountability — Android Mobile (APK)

Offline-ready Android mobile app for GCSS-MC Consolidated Memorandum Receipt (CMR) serialized gear accountability with **Bluetooth HID barcode scanner** support (Netum NT-1228BL, Zebra, Honeywell, Datalogic, or any Bluetooth HID / USB-OTG scanner).

## How to Build Your APK on GitHub (Exact Steps)

1. Create a new repository on GitHub (e.g. `usmc-cmr-accountability-mobile`).
2. Upload **all** files from this folder to the root of your `main` branch — make sure `.github/workflows/main.yml` is inside `.github/workflows/`.
   - *Tip:* If uploading via the GitHub website, drag the files in (or create `.github/workflows/main.yml` via **Add file → Create new file** if your browser skips hidden `.github` folders).
3. Go to the **Actions** tab in your GitHub repo. The **Build USMC CMR Accountability Android APK** workflow will run automatically (about 2–4 minutes).
4. Once it turns green, click the workflow run and download **`USMC-CMR-Accountability-Mobile-APK`** from the **Artifacts** section at the bottom. Unzip it and install `USMC_CMR_Accountability_Mobile.apk` on your Android phone or tablet.

## Bluetooth Scanner Setup on Android
1. Put your scanner (e.g., Netum NT-1228BL) into **Bluetooth HID Keyboard Mode**.
2. Pair it in **Android Settings → Bluetooth**.
3. Open **USMC CMR Accountability**, import your GCSS-MC CMR PDF (100% offline on your phone), pick the TAMCN you want, and start scanning!
   - The app captures Bluetooth scanner bursts automatically **without popping up the Android on-screen keyboard**.
   - Supports DoD UII Data Matrix (`[)>0617V...S<SN>`), 1D Serial Number barcodes, and app-generated replacement QR codes (`CMRQR-<SN>`).
