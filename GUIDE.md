# Panduan Deployment ke Cloudflare Pages

Panduan ini akan membantu Anda men-deploy proyek Astro ITC UNU ke Cloudflare Pages menggunakan GitHub dan menghubungkannya dengan domain `itc-unu.cobalab.web.id`.

---

## Prasyarat

- Akun [GitHub](https://github.com)
- Akun [Cloudflare](https://cloudflare.com)
- Node.js versi 18+ terinstal di komputer lokal
- Git terinstal di komputer lokal

---

## 1. Persiapan Repositori GitHub

### Jika Belum Ada Repositori

1. Buka terminal di root folder proyek (`c:\laragon\www\itc-unu`)

2. Inisialisasi Git dan commit:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ITC UNU Website"
   ```

3. Buat repositori baru di GitHub:
   - Buka https://github.com/new
   - Nama repositori: `itc-unu` (atau sesuai keinginan)
   - Pilih **Private** atau **Public**
   - Jangan centang "Add a README file"
   - Klik **Create repository**

4. Hubungkan dan push ke GitHub:
   ```bash
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/itc-unu.git
   git push -u origin main
   ```

### Jika Repositori Sudah Ada

Untuk update website setelah ada perubahan:

```bash
git add .
git commit -m "Update: deskripsi perubahan"
git push
```

Cloudflare Pages akan otomatis men-deploy ulang setelah push.

---

## 2. Setup Cloudflare Pages

### Menghubungkan dengan GitHub

1. Login ke [Cloudflare Dashboard](https://dash.cloudflare.com/)

2. Pilih akun Anda, lalu masuk ke menu **Workers & Pages** di sidebar kiri

3. Klik tab **Pages**, kemudian klik tombol **Create**

4. Pilih **Connect to Git**

5. Pilih tab **GitHub** dan klik **Connect GitHub**
   - Jika pertama kali, Anda akan diminta mengotorisasi Cloudflare
   - Pilih repositori mana yang ingin diakses (bisa semua atau pilih spesifik)

6. Pilih repositori `itc-unu` dari daftar, lalu klik **Begin setup**

### Konfigurasi Build Settings

Isi konfigurasi berikut:

| Setting | Value |
|---------|-------|
| **Project name** | `itc-unu` (akan menjadi subdomain: `itc-unu.pages.dev`) |
| **Production branch** | `main` |
| **Framework preset** | `Astro` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |

**Environment Variables** (opsional):
- Klik **Add variable** jika ada environment variable yang dibutuhkan
- Untuk proyek ini, tidak diperlukan environment variable tambahan

7. Klik **Save and Deploy**

8. Tunggu proses build selesai (biasanya 1-3 menit)
   - Anda bisa melihat log build secara real-time
   - Jika sukses, akan muncul URL preview: `https://itc-unu.pages.dev`

---

## 3. Konfigurasi Custom Domain

Setelah deployment berhasil, hubungkan dengan domain kustom:

### Menambahkan Custom Domain

1. Di halaman proyek Cloudflare Pages, buka tab **Custom domains**

2. Klik **Set up a custom domain**

3. Masukkan domain: `itc-unu.cobalab.web.id`

4. Klik **Continue**

### Konfigurasi DNS

**Jika domain dikelola di Cloudflare:**
- Cloudflare akan otomatis menambahkan CNAME record
- Klik **Activate domain**
- Status akan berubah menjadi "Active" dalam beberapa menit

**Jika domain dikelola di tempat lain (cPanel, Namecheap, dll):**

Tambahkan DNS record secara manual:

| Type | Name | Target/Value | TTL |
|------|------|--------------|-----|
| CNAME | `itc-unu` | `itc-unu.pages.dev` | Auto |

Kemudian kembali ke Cloudflare dan klik **Activate domain**.

5. Tunggu propagasi DNS (instan hingga 24 jam, biasanya cepat jika menggunakan Cloudflare DNS)

---

## 4. Verifikasi & Testing

### Cek Konfigurasi Astro

Pastikan `astro.config.mjs` sudah benar:

```javascript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://itc-unu.cobalab.web.id',
  integrations: [tailwind(), react()],
});
```

### Testing Website

1. Buka `https://itc-unu.cobalab.web.id` di browser
2. Pastikan:
   - ✅ HTTPS aktif (gembok hijau di address bar)
   - ✅ Semua halaman dapat diakses
   - ✅ Gambar dan asset termuat dengan benar
   - ✅ Navigasi berfungsi normal

---

## 5. Deployment Selanjutnya (Auto Deploy)

Setelah setup awal selesai, setiap kali Anda push perubahan ke branch `main`, Cloudflare Pages akan otomatis:

1. Mendeteksi perubahan dari GitHub
2. Menjalankan build process
3. Men-deploy versi terbaru

### Workflow Update Website

```bash
# 1. Lakukan perubahan pada kode

# 2. Commit perubahan
git add .
git commit -m "Update: deskripsi perubahan"

# 3. Push ke GitHub
git push

# 4. Cloudflare Pages akan auto-deploy (1-3 menit)
```

### Melihat Status Deployment

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Masuk ke **Workers & Pages** > **Pages** > pilih proyek `itc-unu`
3. Tab **Deployments** menampilkan riwayat semua deployment
4. Klik deployment untuk melihat detail log build

---

## 6. Troubleshooting

### Build Failed

Jika build gagal, cek log error di Cloudflare:

1. Buka tab **Deployments** > klik deployment yang gagal
2. Lihat log untuk menemukan error
3. Perbaiki error di kode lokal
4. Push ulang ke GitHub

**Error umum:**
- `Module not found` → Jalankan `npm install` dan commit `package-lock.json`
- `Build command failed` → Pastikan `npm run build` berhasil di lokal

### Gambar Tidak Muncul

- Pastikan gambar ada di folder `public/images/`
- Gunakan path absolut: `/images/nama-gambar.png`
- Nama file case-sensitive di Cloudflare

### Custom Domain Tidak Aktif

- Tunggu propagasi DNS (bisa sampai 24 jam)
- Verifikasi CNAME record sudah benar
- Cek status di tab **Custom domains**

---

## 7. Tips & Best Practices

### Optimasi Build Time

- Gunakan gambar dengan format WebP untuk ukuran lebih kecil
- Kompres gambar sebelum upload (max 500KB per gambar)
- Hapus file yang tidak digunakan

### Preview Deployment

Cloudflare Pages membuat preview URL untuk setiap push ke branch non-main:

```bash
git checkout -b fitur-baru
# lakukan perubahan
git push -u origin fitur-baru
```

Preview URL: `https://[commit-hash].itc-unu.pages.dev`

### Rollback

Jika deployment bermasalah:
1. Buka tab **Deployments**
2. Cari deployment sebelumnya yang stabil
3. Klik **⋮** (menu) > **Rollback to this deployment**

---

## Struktur File Penting

```
itc-unu/
├── public/
│   ├── favicon.png
│   └── images/
│       ├── hero/
│       ├── logo/
│       ├── program/
│       ├── produk/
│       └── galeri/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   └── styles/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Kontak & Support

- **Cloudflare Pages Docs**: https://developers.cloudflare.com/pages/
- **Astro Docs**: https://docs.astro.build/
- **GitHub Docs**: https://docs.github.com/
