# Website Anniversary ke-5

## Cara pakai
1. Buka `script.js`, ubah bagian CONFIG (nama, tanggal jadian, kalimat) dan daftar FOTO.
2. Taruh foto di folder `foto/` (nama file harus sama dengan yang ditulis di `src`).
3. Taruh musik pilihanmu di `musik/lagu.mp3` (kalau namanya beda, ubah di `index.html` pada tag `<audio>`). Musik mulai saat tamu mengetuk layar pembuka, dan tombol musik muncul di pojok kanan bawah.
4. Taruh video di `video/anniversary.mp4` (opsional: gambar sampul `foto/poster.jpg`).
5. Tes lokal: buka folder di VS Code, klik kanan `index.html` > Open with Live Server
   (atau jalankan `python -m http.server` lalu buka http://localhost:8000).

Foto bebas ukuran dan bentuk (potret, lanskap, persegi): tampil utuh tanpa dipotong. Klik foto untuk layar penuh.

## Deploy
- Vercel: upload folder ini ke GitHub, lalu Vercel > Add New Project > pilih repo > Deploy (tanpa setting apa pun).
- GitHub Pages: Settings > Pages > Branch main, folder / (root).

## Tips ukuran
- Foto: lebar maks ~1600px, kompres (tinypng.com), idealnya < 400 KB per foto.
- Video: idealnya < 25 MB (H.264 MP4, 720p/1080p). Batas GitHub 100 MB per file.
