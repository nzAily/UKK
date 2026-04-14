CREATE TABLE IF NOT EXISTS admin (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS siswa (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nis TEXT NOT NULL UNIQUE,
  nama TEXT NOT NULL,
  kelas TEXT NOT NULL,
  password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS kategori (
  id_kategori INTEGER PRIMARY KEY AUTOINCREMENT,
  nama_kategori TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS input_aspirasi (
  id_pelaporan INTEGER PRIMARY KEY AUTOINCREMENT,
  nis TEXT NOT NULL,
  id_kategori INTEGER NOT NULL,
  lokasi TEXT NOT NULL,
  ket TEXT NOT NULL,
  tanggal DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (nis) REFERENCES siswa(nis),
  FOREIGN KEY (id_kategori) REFERENCES kategori(id_kategori)
);

CREATE TABLE IF NOT EXISTS aspirasi (
  id_aspirasi INTEGER PRIMARY KEY AUTOINCREMENT,
  id_pelaporan INTEGER NOT NULL UNIQUE,
  id_kategori INTEGER NOT NULL,
  status TEXT DEFAULT 'Menunggu',
  umpan_balik TEXT,
  tanggal_update DATETIME,
  FOREIGN KEY (id_pelaporan) REFERENCES input_aspirasi(id_pelaporan),
  FOREIGN KEY (id_kategori) REFERENCES kategori(id_kategori)
);
