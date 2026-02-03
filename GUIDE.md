# Panduan Deployment ke Cloudflare Pages

Panduan ini akan membantu Anda men-deploy proyek Astro LSP ITC UNU ke Cloudflare Pages dan menghubungkannya dengan domain `itc-unu.cobalab.web.id`.

## 1. Persiapan Repositori Git

Karena proyek ini berada di lokal, Anda perlu mengunggahnya ke GitHub/GitLab terlebih dahulu agar bisa terhubung dengan Cloudflare Pages.

1.  Buka terminal di root folder proyek (`c:\laragon\www\itc-unu`).
2.  Inisialisasi Git (jika belum):
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
3.  Buat repositori baru di GitHub (misal: `lsp-itc-unu`).
4.  Hubungkan dan push kode lokal ke GitHub:
    ```bash
    git branch -M main
    git remote add origin https://github.com/USERNAME_ANDA/lsp-itc-unu.git
    git push -u origin main
    ```

## 2. Setup Cloudflare Pages

1.  Login ke dashboard [Cloudflare](https://dash.cloudflare.com/).
2.  Masuk ke menu **Workers & Pages** > **Pages**.
3.  Klik tombol **Connect to Git**.
4.  Pilih tab **GitHub** dan hubungkan akun GitHub Anda jika belum.
5.  Pilih repositori `lsp-itc-unu` yang baru saja Anda buat, lalu klik **Begin setup**.

## 3. Konfigurasi Build

Cloudflare biasanya akan mendeteksi Astro secara otomatis, tapi pastikan pengaturannya sebagai berikut:

*   **Project name**: `lsp-itc-unu` (atau nama lain yang Anda inginkan)
*   **Production branch**: `main`
*   **Framework preset**: `Astro`
*   **Build command**: `npm run build`
*   **Build output directory**: `dist`
*   **Environment variables**: (Kosongkan saja untuk saat ini, kecuali Anda punya variabel khusus)

Klik **Save and Deploy**. Tunggu proses build hingga selesai (biasanya 1-2 menit).

## 4. Konfigurasi Custom Domain

Setelah deployment berhasil (Anda akan mendapat URL sementara seperti `lsp-itc-unu.pages.dev`), saatnya menghubungkan domain utama.

1.  Di halaman detail proyek Cloudflare Pages Anda, buka tab **Custom domains**.
2.  Klik tombol **Set up a custom domain**.
3.  Masukkan domain target: `itc-unu.cobalab.web.id`.
4.  Klik **Continue**.
5.  **DNS Setup**:
    *   Jika domain `cobalab.web.id` DNS-nya *sudah* dikelola di Cloudflare ini, Cloudflare akan otomatis menambahkan record CNAME.
    *   Jika DNS dikelola di tempat lain (misal cPanel/Registrar lain), Anda harus menambahkan CNAME record secara manual di penyedia DNS tersebut:
        *   **Type**: `CNAME`
        *   **Name**: `itc-unu` (subdomain)
        *   **Target/Content**: `lsp-itc-unu.pages.dev` (sesuaikan dengan domain default proyek Pages Anda)
6.  Klik **Activate domain**.
7.  Tunggu propagasi DNS (bisa instan atau memakan waktu hingga 24 jam, tetapi biasanya cepat jika menggunakan Cloudflare DNS).

## 5. Verifikasi Akhir

Pastikan `astro.config.mjs` sudah memiliki konfigurasi site yang benar (Langkah ini sudah kami lakukan sebelumnya di kode):

```javascript
export default defineConfig({
  site: 'https://itc-unu.cobalab.web.id', // Pastikan baris ini ada
  // ...
});
```

Buka `https://itc-unu.cobalab.web.id` di browser untuk memastikan website sudah berjalan dengan aman (HTTPS) dan benar.
