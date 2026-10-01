# Portfolio Syukra Wahyu Ramadhan

Website portfolio dengan Next.js (App Router, TypeScript), diekspor jadi situs statis.

## Menjalankan di lokal

```bash
npm install
npm run dev        # buka http://localhost:3000
```

## Mengubah isi

Semua konten (bio, pengalaman, proyek, skill, link) ada di `data/profile.ts`.
Gambar ada di `public/images/`, CV di `public/CV_Syukra_Wahyu_Ramadhan.pdf`.

## Build

```bash
npm run build      # hasilnya di folder out/
```

## Deploy ke GitHub Pages

1. Buat repo baru di GitHub, lalu push isi folder ini ke branch `main`.
2. Di repo: Settings → Pages → Source: pilih **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan build dan deploy otomatis setiap push.

Kalau nama repo-nya `MyNameIsSyukra.github.io`, situsnya ada di `https://MyNameIsSyukra.github.io`.
Nama repo lain (misal `portfolio`) akan ada di `https://MyNameIsSyukra.github.io/portfolio/`; workflow sudah mengatur base path-nya.

Alternatif: import repo ke Vercel, tanpa konfigurasi tambahan.
