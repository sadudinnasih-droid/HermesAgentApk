# Hermes Portal (Capacitor Android)

## Build APK lewat GitHub
1. Upload semua isi folder ini ke repo (branch `main`), termasuk `.github`.
2. Buka tab **Actions** → **Build APK** → tunggu sampai hijau.
3. Unduh **hermes-portal-apk** di bagian Artifacts, ekstrak, lalu pasang `app-debug.apk`.

## Build di komputer (Node 22, JDK 21, Android SDK)
    npm install
    npm run build
    npx cap add android
    npx cap sync android

## Catatan
- Ubah tampilan/fitur di `src/index.html`.
- Endpoint mode Live harus **HTTPS**.
- Jangan menulis token/API key di kode. Isi lewat menu Pengaturan di aplikasi.
- APK ini versi debug. Tanda tangannya bisa berbeda tiap build, jadi hapus versi lama sebelum memasang yang baru (riwayat chat ikut terhapus).
