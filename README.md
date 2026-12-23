# Sekolah Data Challenge

Game simulasi edukatif untuk siswa belajar mengumpulkan, mengolah, menyajikan, dan menganalisis data kehadiran sekolah.

## Tech Stack

- React 19 (TypeScript)
- Vite 6
- Tailwind CSS v4
- Motion
- Recharts

## Cara Menjalankan

### Prerequisites
- **Node.js** 18+ (disarankan LTS)
- npm (sudah termasuk saat instal Node.js)

### 1. Masuk ke direktori project
```bash
cd sekolah-data-challenge
```

### 2. Instal dependensi
```bash
npm install
```

### 3. Jalankan mode development
```bash
npm run dev
```
Buka di browser: **http://localhost:3000/**

> Base path project: `./` (relatif), cocok untuk preview lokal maupun hosting di subfolder.

### 4. Build untuk produksi
```bash
npm run build
```
Hasil build ada di folder `dist/`.

### 5. Jalankan hasil build secara lokal
```bash
npm run preview
```
Lalu buka URL yang muncul di terminal, biasanya:
**http://localhost:4173/**

### Jangan buka `dist/index.html` dengan drag-and-drop ke browser
Membuka file lewat protokol `file://` akan gagal (CORS / asset tidak termuat). Selalu sajikan `dist/` lewat HTTP, misalnya `npm run preview`, atau deploy ke hosting web.

Perlu versi yang bisa dibuka dengan klik dua kali `index.html` tanpa server? Jalankan `npm run build:offline`; hasilnya ada di `dist-offline/`. Lihat bagian 2b di [docs/DEPLOY_SERVER_INTERNAL.md](docs/DEPLOY_SERVER_INTERNAL.md).

## Script Lain

| Perintah | Keterangan |
| --- | --- |
| `npm run lint` | Cek TypeScript tanpa emit |
| `npm run build:offline` | Build versi klik langsung (tanpa server) ke `dist-offline/` |
| `npm run clean` | Hapus folder `dist/` dan `dist-offline/` |

## Deploy ke Server Internal

Lihat [docs/DEPLOY_SERVER_INTERNAL.md](docs/DEPLOY_SERVER_INTERNAL.md) untuk panduan build, unggah, konfigurasi Nginx/Apache/IIS, update, dan rollback.

## Embed di Aplikasi Buku

Simulasi bisa dimuat lewat `<iframe>` di dalam modal/dialog aplikasi host. Tombol **X** di pojok kanan atas halaman utama mengirim pesan ke window parent:

```js
{ type: 'close', source: 'sekolah-data-challenge' }
```

Host cukup mendengarkan pesan tersebut lalu menutup modal-nya:

```js
window.addEventListener('message', (event) => {
  if (event.data?.type === 'close' && event.data?.source === 'sekolah-data-challenge') {
    closeSimulationModal(); // fungsi penutup modal milik host
  }
});
```

Jika simulasi dibuka langsung (bukan iframe), tombol X mencoba `window.close()`, yang hanya berhasil bila tab dibuka lewat `window.open`.

## Deploy GitHub Pages

Repository: https://github.com/rhmn68/aigensee-sekolah-data-challenge-main

URL deployment: https://rhmn68.github.io/aigensee-sekolah-data-challenge-main/

Di Settings → Pages, pilih sumber **GitHub Actions**. Workflow `.github/workflows/deploy.yml` akan memeriksa TypeScript, membangun aplikasi dengan base path `/aigensee-sekolah-data-challenge-main/`, dan deploy setelah push ke `main` atau `master`.
