const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'pengaduan.db');
const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
db.exec(schema);

const adminExists = db.prepare('SELECT id FROM admin WHERE username = ?').get('admin');
if (!adminExists) {
  const hashed = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admin (username, password) VALUES (?, ?)').run('admin', hashed);
}

const kategoriData = ['Ruang Kelas', 'Toilet', 'Laboratorium', 'Perpustakaan', 'Kantin', 'Lapangan', 'Aula', 'Parkir'];
kategoriData.forEach(nama => {
  const exists = db.prepare('SELECT id_kategori FROM kategori WHERE nama_kategori = ?').get(nama);
  if (!exists) {
    db.prepare('INSERT INTO kategori (nama_kategori) VALUES (?)').run(nama);
  }
});

const siswaExists = db.prepare('SELECT id FROM siswa WHERE nis = ?').get('2024001');
if (!siswaExists) {
  const hashed = bcrypt.hashSync('siswa123', 10);
  db.prepare('INSERT INTO siswa (nis, nama, kelas, password) VALUES (?, ?, ?, ?)').run('2024001', 'Edward Maulidul', 'XII BD 1', hashed);
}

module.exports = db;
