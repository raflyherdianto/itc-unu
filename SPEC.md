Spesifikasi: Profil Perusahaan LSP - Google Gemini 3 Pro Edition
1. Ikhtisar Proyek
Membuat situs web Profil Perusahaan Statis yang sangat cepat dan responsif untuk Lembaga Sertifikasi Profesi (LSP) di lingkungan Perguruan Tinggi. Situs web ini berfungsi sebagai pusat informasi skema sertifikasi, pendaftaran, dan kredibilitas lembaga.
2. Tumpukan Teknologi
Kerangka Kerja: Astro Build (Arsitektur Pulau untuk performa maksimal).
Gaya: Tailwind CSS (Kerangka kerja berbasis utilitas).
Ikon: Lucide React atau Iconify.
Animasi: Astro View Transitions & Framer Motion (untuk animasi ringan).
Penyebaran: Vercel / Netlify / Cloudflare Pages.
3. Sistem Desain
Warna Primer: #139611 (Hijau Profesional - Melambangkan pertumbuhan & kompetensi).
Warna Sekunder: #FFFFFF (Putih Bersih - Fokus pada kejelasan informasi).
Aksen: Abu-abu lembut #F9FAFB untuk bagian latar belakang.
Tipografi: Sans-serif (Inter atau Plus Jakarta Sans) untuk kesan modern.
Pendekatan: Desain Mobile-First (Optimal di smartphone, elegan di desktop).
4. Fitur Utama & Struktur Halaman
Beranda: Bagian pahlawan dengan CTA "Daftar Sertifikasi", Statistik (Jumlah Pemegang Sertifikat), dan Mitra Perguruan Tinggi.
Skema Sertifikasi: Daftar skema kompetensi yang tersedia (menggunakan UI Kartu).
Prosedur: Alur pendaftaran sertifikasi yang jelas dalam bentuk langkah demi langkah.
Tentang Kami: Visi, misi, dan struktur organisasi LSP.
Verifikasi Sertifikat: Formulir sederhana untuk mengarahkan pengguna ke database sertifikasi.
Blog/Berita: Pembaruan kegiatan pelatihan dan jadwal asesmen.
5. Spesifikasi Teknis
Optimasi SEO:
Penggunaan Astro SEO Metadata.
Sitemap XML otomatis dan file robots.txt.
Optimasi gambar menggunakan komponen <Image /> bawaan Astro.
Performa:
Target Skor Google Lighthouse: 100/100 untuk Performa & SEO.
Nol Javascript secara default (hanya dimuat pada komponen interaktif).
Animasi:
Scroll-reveal ringan di setiap bagian.
Efek hover pada tombol dan kartu skema.
Transisi halus antar halaman.
6. Struktur Proyek (Pohon File)
text
/src
  /components
    Header.astro
    Hero.astro
    Features.astro
    Footer.astro
  /layouts
    MainLayout.astro
  /pages
    index.astro
    skema.astro
    kontak.astro
  /content
    blog/ (file Markdown)