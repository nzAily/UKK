# Aplikasi Pengaduan Sarana Sekolah

Aplikasi web pelaporan sarana dan prasarana sekolah berbasis **Node.js**, **Express**, dan **SQLite**. Dibangun sebagai proyek coba coba

---

## Fitur Utama

Aplikasi ini memiliki 2 tingkat hak akses (*role*), yakni **Siswa** dan **Admin**:

### Panel Siswa (Pelapor)
- Mampu mengirim aspirasi kerusakan sarana lengkap dengan kategori, lokasi, dan penjelasan (keterangan).
- Dashboard informatif untuk melacak laporan-laporan dari pengguna bersangkutan.
- Memantau *timeline tracking* secara proaktif (*Menunggu -> Proses -> Selesai*).
- Dapat melihat status penanganan dan umpan balik teknis dari administrator.

### Panel Admin
- *Dashboard statistic* merangkum volume masuk pelaporan.
- Fitur *Filter* multi-dimensional (Saring menurut Tanggal, Bulan, NIS Siswa, maupun Kategori).
- Kuasa menimbang, merubah status resolusi penanganan.
- Kewenangan membubuhkan keterangan penutup / umpan balik langsung kepada siswa pengguna.
- Penyimpanan *Histori* penanganan yang bersih ketika kasus diselesaikan.

---

## Teknologi (Tech Stack)

Aplikasi dibangun tanpa bergantung pada framework CSS berat, demi optimisasi kecepatan dan fleksibilitas *Glassmorphism Dark Theme* kustom.

- **Backend:** Node.js, Express.js
- **Database:** SQLite3 (`better-sqlite3`) *—Portable! Tanpa perlu install server DB tambahan (XAMPP/MySQL).*
- **Authentication:** `express-session`, enkripsi hash password via `bcryptjs`.
- **View Engine:** EJS (Templating dinamis).
- **Styling:** Vanilla CSS3.

---

## Panduan Instalasi (Development)

Untuk mereplikasi dan menjalankan *project* ini secara lokal di PC kamu:

1. **Pastikan sudah ter-install:** [Node.js](https://nodejs.org/en/) versi 18 ke atas.
2. **Download / Clone repo ini** dan masuk ke direktori folder:
   ```bash
   cd UKK-main
   ```
3. **Mulai install seluruh pustaka dependencies (library):**
   ```bash
   npm install
   ```
4. **Jalankan Aplikasi:**
   ```bash
   npm run dev
   ```
   *(Menggunakan Nodemon, server akan merestart sendiri setiap mendeteksi resave di script)*.

5. **Akses Dashboard:**
   Buka browser dan ketik alamat:
   👉 `http://localhost:3001`

---

## Hak Akses (Seeder)
Server secara logis dirancang untuk mempopulasi/men-suntik (*inject*) akun contoh *(default seeder)* di saat runtime jika database mendeteksi absennya entri.

| Tipe Akun | Username / NIS | Kata Sandi (Password) |
| :--- | :--- | :--- |
| **Admin Utama** | `admin` | `admin123` |
| **Akun Siswa** | `2024001` | `siswa123` |

---
