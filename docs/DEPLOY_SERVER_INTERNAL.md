# Panduan Deploy ke Server Internal

Panduan ini menjelaskan cara memasang **Sekolah Data Challenge** di server internal (jaringan sekolah/kantor), tanpa GitHub Pages.

## Ringkasan

Aplikasi ini adalah **situs statis** (React + Vite). Hasil build berupa HTML, JS, CSS, gambar, audio, dan font di folder `dist/`. Artinya:

- Tidak perlu Node.js di server. Node hanya dibutuhkan di mesin yang melakukan build.
- Tidak ada backend, database, atau variabel lingkungan (`.env`).
- Server cukup menyajikan file statis lewat HTTP, misalnya dengan **Nginx**, **Apache**, atau **IIS**.
- Semua path di hasil build bersifat **relatif** (`base: './'` di `vite.config.ts`), jadi aplikasi bisa dipasang di root domain (`http://game.sekolah.local/`) maupun di subfolder (`http://intranet.local/data-challenge/`) tanpa perlu build ulang.
- Tidak ada routing sisi klien (hanya satu `index.html`), jadi tidak perlu aturan *fallback* SPA.

Ukuran hasil build sekitar **5 MB**.

> Hanya punya akses FTP? Langsung ke bagian **2a**. Cukup build, lalu unggah isi `dist/`.
>
> Tidak ada server sama sekali? Bagian **2b** menjelaskan versi yang bisa dibuka dengan klik dua kali `index.html`.

```
[Mesin build]  --pnpm build-->  dist/  --rsync/scp-->  [Server internal: Nginx/Apache]  --HTTP-->  [Browser siswa]
```

## 1. Prasyarat

**Mesin build** (laptop developer atau server CI):

- Node.js 22 LTS (minimal 18)
- pnpm 10 (`corepack enable` lalu `corepack prepare pnpm@10 --activate`), atau npm
- Git

**Server internal:**

- Linux (contoh di panduan ini memakai Ubuntu/Debian) atau Windows Server dengan IIS
- Web server: Nginx (disarankan) atau Apache
- Akses SSH untuk mengunggah file
- Nama host atau IP yang bisa dijangkau perangkat siswa, misalnya `game.sekolah.local` atau `192.168.1.20`

## 2. Build aplikasi

Jalankan di mesin build, dari folder proyek:

```bash
pnpm install --frozen-lockfile
```

```bash
pnpm run lint
```

```bash
pnpm run build
```

Jika memakai npm: `npm install`, `npm run lint`, lalu `npm run build`.

Hasilnya ada di `dist/`:

```
dist/
├── index.html
├── img/            (favicon dan logo dari public/)
└── assets/         (JS, CSS, gambar, audio, font, nama file ber-hash)
```

> Jangan memakai flag `--base=/aigensee-sekolah-data-challenge-main/` seperti di workflow GitHub Pages. Flag itu khusus GitHub Pages. Untuk server internal, cukup `pnpm run build` agar path tetap relatif.

Cek hasil build secara lokal sebelum diunggah:

```bash
pnpm run preview
```

Buka `http://localhost:4173/` dan pastikan aplikasi berjalan.

## 2a. Jika server hanya bisa diakses lewat FTP

Banyak hosting sekolah hanya memberi akses FTP, tanpa SSH dan tanpa akses ke konfigurasi Nginx/Apache. Untuk aplikasi ini **itu sudah cukup**: hasil build tidak butuh PHP, Node.js, database, maupun pengaturan server. Langkah 3 sampai 7 di bawah bisa dilewati.

Syaratnya hanya satu: folder yang diunggah lewat FTP memang disajikan oleh web server (biasanya `public_html`, `htdocs`, atau `www`). FTP hanya untuk mengunggah file; aplikasinya tetap dibuka lewat alamat `http://`.

**Siapkan paket** di mesin build:

```bash
pnpm run build
```

```bash
cd dist && zip -qr ../sekolah-data-challenge-ftp.zip . && cd ..
```

Zip ini bisa dikirim ke pengelola server bila yang memegang akses FTP adalah pihak lain.

**Unggah** dengan klien FTP (FileZilla, WinSCP, atau Cyberduck):

1. Sambungkan ke server FTP dengan akun yang diberikan pengelola hosting.
2. Masuk ke folder web (`public_html`, `htdocs`, atau `www`).
3. Unggah **seluruh isi** folder `dist/` (bukan folder `dist`-nya), yaitu `index.html`, folder `assets/`, dan folder `img/`:
   - langsung ke folder web, maka aplikasi terbuka di `http://domain-anda/`, atau
   - ke subfolder baru, misalnya `public_html/data-challenge/`, maka aplikasi terbuka di `http://domain-anda/data-challenge/`.
4. Gunakan mode transfer **Binary** atau **Auto**, jangan ASCII. Mode ASCII merusak gambar, audio, dan font.
5. Buka alamatnya di browser dan jalankan checklist di bagian 8.

Bila memakai subfolder, buka alamat **dengan garis miring di akhir** (`.../data-challenge/`). Tanpa garis miring, sebagian server memuat asset dari folder yang salah.

**Update lewat FTP:** hapus isi folder lama di server, lalu unggah isi `dist/` yang baru. Menimpa saja tanpa menghapus juga berjalan, tetapi file lama ber-hash di `assets/` akan menumpuk. Jika ingin tanpa jeda, unggah dulu ke folder baru (misalnya `data-challenge-baru/`), periksa, lalu ganti nama folder lewat klien FTP.

**Jika gambar latar atau font tidak muncul** dan hosting memakai Apache, unggah file bernama `.htaccess` ke folder aplikasi dengan isi berikut:

```apache
AddType image/webp .webp
AddType font/otf .otf .OTF
AddType font/ttf .ttf
```

Jika setelah itu situs menampilkan *500 Internal Server Error*, berarti hosting tidak mengizinkan pengaturan ini. Hapus kembali `.htaccess` dan hubungi pengelola hosting.

## 2b. Versi klik langsung (tanpa server)

Untuk komputer yang tidak punya akses server sama sekali, misalnya dibagikan lewat flashdisk ke komputer lab, ada build khusus yang bisa dibuka dengan **klik dua kali `index.html`**.

Build biasa (`pnpm run build`) tidak bisa dibuka dengan cara ini. Skripnya berupa JavaScript module, dan browser memblokir module yang dimuat dari `file://`. Build offline (`vite.config.offline.ts`) mengatasinya dengan tiga cara:

- JS dibundel sebagai skrip biasa (IIFE), bukan module.
- Atribut `type="module"` dan `crossorigin` dihapus dari `index.html`.
- Font disisipkan langsung ke dalam bundel, karena font dari `file://` juga diblokir.

Gambar dan audio tetap berupa file terpisah, karena keduanya boleh dimuat dari `file://`.

**Buat paket:**

```bash
pnpm run build:offline
```

```bash
cd dist-offline && zip -qr ../sekolah-data-challenge-offline.zip . && cd ..
```

**Cara pakai:** ekstrak zip, lalu klik dua kali `index.html`. Folder `assets/` dan `img/` harus tetap berada di sebelah `index.html`. Zip harus diekstrak dulu; membuka `index.html` langsung dari dalam zip tidak akan berjalan.

**Video tutorial YouTube:**

YouTube menolak embed dari halaman `file://` (*Error 153*), karena halaman lokal tidak punya alamat situs untuk dikirim sebagai *Referer*. Karena itu, saat dibuka dari file lokal, aplikasi tidak memuat YouTube langsung. Aplikasi memuat halaman perantara `video-embed.html` (dari `public/`) yang di-hosting online, dan halaman itulah yang menampilkan video YouTube. Video tetap membutuhkan internet; permainannya sendiri tidak.

- Alamat perantara bawaan: `https://rhmn68.github.io/aigensee-sekolah-data-challenge-main/video-embed.html`. File ini ikut ter-deploy otomatis ke GitHub Pages setelah perubahan masuk ke `main`.
- Untuk memakai hosting sendiri (misalnya situs FTP sekolah), unggah `video-embed.html` ke sana, lalu build dengan alamatnya:

```bash
VITE_VIDEO_EMBED_URL=https://situs-sekolah.example/data-challenge/video-embed.html pnpm run build:offline
```

- Bila dibuka lewat `http://` (hosting atau FTP), aplikasi tetap memuat YouTube langsung tanpa perantara.

**Keterbatasan lain:**

- File JS sekitar 2,7 MB, karena font ikut di dalamnya. Pemuatan awal sedikit lebih lama, tetapi tetap cepat karena dibaca dari disk lokal.
- Sudah diuji di Chrome. Safari dan Edge perlu dicoba di perangkat yang akan dipakai.

Untuk hosting web (FTP atau server), tetap gunakan build biasa dari bagian 2.

## 3. Siapkan server

Contoh berikut untuk Ubuntu/Debian dengan Nginx.

```bash
sudo apt update && sudo apt install -y nginx
```

Buat struktur folder rilis. Setiap deploy disimpan di folder bertanggal, lalu symlink `current` menunjuk ke rilis aktif. Cara ini memudahkan rollback.

```bash
sudo mkdir -p /var/www/sekolah-data-challenge/releases
```

```bash
sudo chown -R $USER:www-data /var/www/sekolah-data-challenge
```

Struktur akhirnya:

```
/var/www/sekolah-data-challenge/
├── releases/
│   ├── 20261208-0900/
│   └── 20261215-1400/
└── current -> releases/20261215-1400
```

## 4. Unggah hasil build

Dari mesin build (ganti `user@192.168.1.20` dengan akun dan alamat server Anda):

```bash
RELEASE=$(date +%Y%m%d-%H%M) && rsync -az --delete dist/ user@192.168.1.20:/var/www/sekolah-data-challenge/releases/$RELEASE/ && ssh user@192.168.1.20 "ln -sfn /var/www/sekolah-data-challenge/releases/$RELEASE /var/www/sekolah-data-challenge/current"
```

Perintah di atas menyalin isi `dist/` ke folder rilis baru, lalu memindahkan symlink `current` ke rilis tersebut. Perpindahan symlink bersifat atomik, jadi pengguna tidak melihat situs setengah terunggah.

Tanpa `rsync` (misalnya dari Windows), gunakan `scp -r dist/* user@server:/path/rilis/` atau WinSCP, lalu buat symlink lewat SSH.

## 5. Konfigurasi web server

### Opsi A: Nginx, di root domain

Buat file `/etc/nginx/sites-available/sekolah-data-challenge`:

```nginx
server {
    listen 80;
    server_name game.sekolah.local;   # atau IP server

    root /var/www/sekolah-data-challenge/current;
    index index.html;

    # Kompresi untuk JS/CSS/SVG
    gzip on;
    gzip_types text/css application/javascript image/svg+xml application/json;
    gzip_min_length 1024;

    # Asset ber-hash: aman di-cache lama
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    # index.html jangan di-cache, agar rilis baru langsung terlihat
    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

File `mime.types` bawaan Nginx belum mengenal font `.otf` dan `.ttf`. Tambahkan dua baris berikut di dalam blok `types { ... }` pada `/etc/nginx/mime.types` (jangan menulis blok `types` baru di dalam `server`, karena itu akan menimpa seluruh daftar MIME bawaan):

```nginx
    font/otf  otf;
    font/ttf  ttf;
```

Aktifkan dan muat ulang:

```bash
sudo ln -s /etc/nginx/sites-available/sekolah-data-challenge /etc/nginx/sites-enabled/
```

```bash
sudo nginx -t && sudo systemctl reload nginx
```

### Opsi B: Nginx, di subfolder server yang sudah ada

Jika server intranet sudah melayani situs lain dan aplikasi ingin dipasang di `http://intranet.local/data-challenge/`, tambahkan blok ini di dalam `server { ... }` yang sudah ada:

```nginx
location /data-challenge/ {
    alias /var/www/sekolah-data-challenge/current/;
    index index.html;
}

location /data-challenge/assets/ {
    alias /var/www/sekolah-data-challenge/current/assets/;
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location = /data-challenge {
    return 301 /data-challenge/;
}
```

Garis miring di akhir `/data-challenge/` penting. Karena path build relatif, URL tanpa garis miring akhir akan memuat asset dari lokasi yang salah, sehingga perlu redirect di atas.

### Opsi C: Apache

```bash
sudo apt install -y apache2
```

Buat `/etc/apache2/sites-available/sekolah-data-challenge.conf`:

```apache
<VirtualHost *:80>
    ServerName game.sekolah.local
    DocumentRoot /var/www/sekolah-data-challenge/current

    <Directory /var/www/sekolah-data-challenge/current>
        Options -Indexes +FollowSymLinks
        AllowOverride None
        Require all granted
    </Directory>

    AddType font/otf .otf .OTF
    AddType font/ttf .ttf

    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml
    </IfModule>

    <LocationMatch "^/assets/">
        Header set Cache-Control "public, max-age=31536000, immutable"
    </LocationMatch>

    <Files "index.html">
        Header set Cache-Control "no-cache"
    </Files>
</VirtualHost>
```

```bash
sudo a2enmod headers deflate && sudo a2ensite sekolah-data-challenge && sudo systemctl reload apache2
```

Untuk subfolder di Apache, cukup salin isi `dist/` ke subfolder di bawah `DocumentRoot` yang ada (misalnya `/var/www/html/data-challenge/`).

### Opsi D: Windows Server (IIS)

1. Salin isi `dist/` ke folder, misalnya `C:\inetpub\sekolah-data-challenge\`.
2. Di IIS Manager, buat **Site** baru (atau **Application** di bawah situs yang ada) dengan *physical path* ke folder tersebut.
3. Di **MIME Types**, pastikan ada `.otf` → `font/otf`, `.ttf` → `font/ttf`, dan `.webp` → `image/webp`. Versi IIS lama sering belum punya `.webp`, sehingga gambar latar tidak muncul.
4. Pastikan *Default Document* berisi `index.html`.

## 6. Nama host di jaringan internal

Agar siswa bisa membuka `http://game.sekolah.local`, minta admin jaringan menambahkan record DNS internal (A record) yang mengarah ke IP server. Jika tidak ada DNS internal, gunakan alamat IP langsung, misalnya `http://192.168.1.20/`.

Pastikan firewall server membuka port 80 (dan 443 bila memakai HTTPS):

```bash
sudo ufw allow 'Nginx Full'
```

## 7. HTTPS (opsional, disarankan)

Aplikasi berjalan normal di HTTP. HTTPS tetap disarankan bila server juga melayani aplikasi lain atau bila kebijakan sekolah mewajibkannya. Untuk jaringan internal tanpa domain publik, gunakan sertifikat dari CA internal organisasi, lalu tambahkan di Nginx:

```nginx
server {
    listen 443 ssl;
    server_name game.sekolah.local;
    ssl_certificate     /etc/ssl/certs/game.sekolah.local.crt;
    ssl_certificate_key /etc/ssl/private/game.sekolah.local.key;
    # ... sisa konfigurasi sama seperti Opsi A
}
```

Sertifikat *self-signed* akan memunculkan peringatan di browser siswa, kecuali CA-nya dipasang di perangkat mereka.

## 8. Verifikasi setelah deploy

- [ ] Halaman splash tampil lengkap dengan logo dan gambar latar.
- [ ] Font judul (font display) dan Noto Sans termuat. Cek di DevTools → Network, tidak ada error 404 pada file `.otf`/`.ttf`.
- [ ] Musik latar dan efek suara berbunyi setelah interaksi pertama (tombol mulai).
- [ ] Bisa masuk ke arena, menghitung siswa, membuat grafik, dan menjawab kuis sampai level selesai.
- [ ] Favicon muncul di tab browser.
- [ ] Diuji di perangkat yang dipakai siswa (Chromebook, tablet, atau PC lab), termasuk mode landscape.

Cek cepat dari terminal:

```bash
curl -I http://game.sekolah.local/
```

```bash
curl -sI http://game.sekolah.local/ | grep -i content-type
```

## 9. Update dan rollback

**Update:** ulangi langkah 2 (build) dan 4 (unggah). Rilis baru otomatis aktif setelah symlink dipindah, tanpa perlu restart Nginx.

**Rollback** ke rilis sebelumnya:

```bash
ssh user@192.168.1.20 "ls -1 /var/www/sekolah-data-challenge/releases"
```

```bash
ssh user@192.168.1.20 "ln -sfn /var/www/sekolah-data-challenge/releases/20261208-0900 /var/www/sekolah-data-challenge/current"
```

**Bersihkan rilis lama** (simpan 5 terakhir):

```bash
ssh user@192.168.1.20 "cd /var/www/sekolah-data-challenge/releases && ls -1t | tail -n +6 | xargs -r rm -rf"
```

## 10. Otomatisasi (opsional)

Jika server internal bisa dijangkau dari runner CI (misalnya GitHub Actions *self-hosted runner* yang dipasang di jaringan sekolah), langkah build dan unggah bisa dijalankan otomatis setiap push ke `main`. Contoh job:

```yaml
name: Deploy ke server internal

on:
  workflow_dispatch:

jobs:
  deploy:
    runs-on: self-hosted
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 10
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm run lint
      - run: pnpm run build
      - name: Rilis
        run: |
          RELEASE=$(date +%Y%m%d-%H%M)
          rsync -az --delete dist/ ${{ secrets.DEPLOY_TARGET }}:/var/www/sekolah-data-challenge/releases/$RELEASE/
          ssh ${{ secrets.DEPLOY_TARGET }} "ln -sfn /var/www/sekolah-data-challenge/releases/$RELEASE /var/www/sekolah-data-challenge/current"
```

Simpan alamat server (`user@host`) di secret `DEPLOY_TARGET`, dan pasang kunci SSH khusus deploy di runner. Jangan menyimpan password atau kunci privat di repository.

## 11. Pemecahan masalah

| Gejala | Kemungkinan penyebab | Solusi |
| --- | --- | --- |
| Halaman putih, error 404 untuk `index-*.js` | Build memakai `--base` GitHub Pages, atau URL subfolder tanpa garis miring akhir | Build ulang dengan `pnpm run build` biasa; tambahkan redirect ke URL dengan `/` di akhir |
| Gambar latar tidak muncul | Server tidak mengenal MIME `.webp` (umum di IIS lama) | Tambahkan MIME `image/webp` |
| Font jatuh ke font bawaan | MIME `.otf`/`.ttf` salah, atau file 404 | Tambahkan MIME font di `mime.types` seperti di bagian 5 |
| Suara tidak berbunyi | Browser memblokir autoplay sebelum ada interaksi | Normal; audio aktif setelah pengguna menekan tombol. Cek juga tombol audio di aplikasi |
| Setelah update, siswa masih melihat versi lama | `index.html` ter-cache | Pastikan header `Cache-Control: no-cache` untuk `index.html`, lalu minta muat ulang (Ctrl+Shift+R) |
| `403 Forbidden` | Izin folder | `sudo chmod -R o+rX /var/www/sekolah-data-challenge` dan pastikan Nginx boleh mengikuti symlink |
| Dibuka langsung dari `dist/index.html` gagal | Build biasa tidak mendukung `file://` | Sajikan lewat web server, atau pakai versi klik langsung (bagian 2b) |
