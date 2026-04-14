const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { requireSiswa } = require('../middleware/auth');

router.use(requireSiswa);

router.get('/dashboard', (req, res) => {
  const nis = req.session.user.nis;
  const kategori = db.prepare('SELECT * FROM kategori').all();

  const histori = db.prepare(`
    SELECT a.id_aspirasi, a.status, a.umpan_balik, a.tanggal_update,
           ia.id_pelaporan, ia.lokasi, ia.ket, ia.tanggal,
           k.nama_kategori
    FROM aspirasi a
    JOIN input_aspirasi ia ON a.id_pelaporan = ia.id_pelaporan
    JOIN kategori k ON ia.id_kategori = k.id_kategori
    WHERE ia.nis = ?
    ORDER BY ia.tanggal DESC
  `).all(nis);

  res.render('siswa/dashboard', {
    title: 'Dashboard Siswa',
    user: req.session.user,
    kategori,
    histori,
    error: req.flash('error'),
    success: req.flash('success')
  });
});

router.post('/aspirasi', (req, res) => {
  const { id_kategori, lokasi, ket } = req.body;
  const nis = req.session.user.nis;

  if (!id_kategori || !lokasi || !ket) {
    req.flash('error', 'Semua field wajib diisi.');
    return res.redirect('/siswa/dashboard');
  }

  const insert = db.prepare(`
    INSERT INTO input_aspirasi (nis, id_kategori, lokasi, ket) VALUES (?, ?, ?, ?)
  `).run(nis, id_kategori, lokasi, ket);

  db.prepare(`
    INSERT INTO aspirasi (id_pelaporan, id_kategori, status) VALUES (?, ?, 'Menunggu')
  `).run(insert.lastInsertRowid, id_kategori);

  req.flash('success', 'Aspirasi berhasil dikirim.');
  res.redirect('/siswa/dashboard');
});

router.get('/aspirasi/:id', (req, res) => {
  const nis = req.session.user.nis;

  const aspirasi = db.prepare(`
    SELECT a.id_aspirasi, a.status, a.umpan_balik, a.tanggal_update,
           ia.id_pelaporan, ia.lokasi, ia.ket, ia.tanggal,
           k.nama_kategori
    FROM aspirasi a
    JOIN input_aspirasi ia ON a.id_pelaporan = ia.id_pelaporan
    JOIN kategori k ON ia.id_kategori = k.id_kategori
    WHERE a.id_aspirasi = ? AND ia.nis = ?
  `).get(req.params.id, nis);

  if (!aspirasi) {
    req.flash('error', 'Aspirasi tidak ditemukan.');
    return res.redirect('/siswa/dashboard');
  }

  res.render('siswa/detail', {
    title: 'Detail Aspirasi',
    user: req.session.user,
    aspirasi,
    error: req.flash('error'),
    success: req.flash('success')
  });
});

module.exports = router;
