# 2026 NYA KITAA ♡

Album kenangan digital berbasis HTML, CSS, dan JavaScript murni (tanpa backend). Siap di-hosting di GitHub Pages.

## Struktur
```
index.html
css/style.css
js/script.js          <- data foto, judul, tanggal, cerita
fonts/                <- Oliver-Regular.ttf, Papernotes.ttf (+ .woff2)
assets/photos/<bulan>/ <- foto per bulan
assets/music/our-song.mp3  <- lagu (kamu yang menambahkan)
assets/decorations/   <- gambar referensi bingkai
```

## Menambah foto dan cerita
1. Taruh foto di `assets/photos/<nama-bulan>/`, misalnya `assets/photos/februari/foto-1.jpg`.
2. Buka `js/script.js`, cari bulan yang sesuai di `const memories`, lalu tambahkan objek ke `photos`:
```js
{
  src: "./assets/photos/februari/foto-1.jpg",
  title: "Judul kenangan",
  date: "14 Februari 2026",
  story: "Tulis cerita di balik foto ini."
}
```
3. Rasio foto dipertahankan (portrait, landscape, atau persegi), bingkai menyesuaikan otomatis.
4. Bila file foto belum ada, tampil placeholder "Foto belum ditambahkan" dan situs tetap berjalan. Bulan tanpa foto menampilkan tampilan kosong yang lucu.
5. Saran: kecilkan foto ke lebar sekitar 1200 px (JPG/WebP) agar situs cepat dibuka.

## Mengganti musik
Letakkan file MP3 di `assets/music/our-song.mp3` (nama harus sama). Musik hanya berbunyi setelah tombol "Putar lagu kita" ditekan, volume awal 25%.

## Font
Font dipanggil lewat `@font-face` di `css/style.css`. Untuk mengganti, timpa file di folder `fonts/` dengan nama yang sama, atau ubah path di `@font-face`. Oliver untuk teks utama, Papernotes untuk judul dan aksen.

## Menjalankan
Lokal: buka `index.html` di browser (atau VS Code + Live Server).
GitHub Pages: unggah seluruh isi folder ke repositori, lalu Settings > Pages > Deploy from a branch > `main` / root.

Ganti nama bulan, subjudul, atau warna (variabel `:root` di `style.css`) sesuai selera.
