const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { requireAdmin } = require('../middleware/auth');

router.use(requireAdmin);

router.get('/dashboard', (req, res) => {
  const { tanggal, bulan, nis, id_kategori } = req.query;

  let query = `
    SELECT a.id_aspirasi, a.status, a.umpan_balik, a.tanggal_update,
           ia.id_pelaporan, ia.lokasi, ia.ket, ia.tanggal,
           s.nis, s.nama, s.kelas,
           k.nama_kategori
    FROM aspirasi a
    JOIN input_aspirasi ia ON a.id_pelaporan = ia.id_pelaporan
    JOIN siswa s ON ia.nis = s.nis
    JOIN kategori k ON ia.id_kategori = k.id_kategori
    WHERE 1=1
  `;
  const params = [];

  if (tanggal) {
    query += ` AND DATE(ia.tanggal) = ?`;
    params.push(tanggal);
  }
  if (bulan) {
    query += ` AND strftime('%Y-%m', ia.tanggal) = ?`;
    params.push(bulan);
  }
  if (nis) {
    query += ` AND ia.nis LIKE ?`;
    params.push(`%${nis}%`);
  }
  if (id_kategori) {
    query += ` AND ia.id_kategori = ?`;
    params.push(id_kategori);
  }

  query += ` ORDER BY ia.tanggal DESC`;

  const aspirasi = db.prepare(query).all(...params);
  const kategori = db.prepare('SELECT * FROM kategori').all();
  const semuaSiswa = db.prepare('SELECT nis, nama FROM siswa').all();

  const stats = {
    total: db.prepare('SELECT COUNT(*) as c FROM aspirasi').get().c,
    menunggu: db.prepare("SELECT COUNT(*) as c FROM aspirasi WHERE status = 'Menunggu'").get().c,
    proses: db.prepare("SELECT COUNT(*) as c FROM aspirasi WHERE status = 'Proses'").get().c,
    selesai: db.prepare("SELECT COUNT(*) as c FROM aspirasi WHERE status = 'Selesai'").get().c
  };

  res.render('admin/dashboard', {
    title: 'Dashboard Admin',
    user: req.session.user,
    aspirasi,
    kategori,
    semuaSiswa,
    stats,
    filter: { tanggal, bulan, nis, id_kategori },
    error: req.flash('error'),
    success: req.flash('success')
  });
});

router.get('/aspirasi/:id', (req, res) => {
  const aspirasi = db.prepare(`
    SELECT a.id_aspirasi, a.status, a.umpan_balik, a.tanggal_update,
           ia.id_pelaporan, ia.lokasi, ia.ket, ia.tanggal,
           s.nis, s.nama, s.kelas,
           k.nama_kategori
    FROM aspirasi a
    JOIN input_aspirasi ia ON a.id_pelaporan = ia.id_pelaporan
    JOIN siswa s ON ia.nis = s.nis
    JOIN kategori k ON ia.id_kategori = k.id_kategori
    WHERE a.id_aspirasi = ?
  `).get(req.params.id);

  if (!aspirasi) {
    req.flash('error', 'Aspirasi tidak ditemukan.');
    return res.redirect('/admin/dashboard');
  }

  res.render('admin/detail', {
    title: 'Detail Aspirasi',
    user: req.session.user,
    aspirasi,
    error: req.flash('error'),
    success: req.flash('success')
  });
});

router.post('/aspirasi/:id', (req, res) => {
  const { status, umpan_balik } = req.body;
  const validStatus = ['Menunggu', 'Proses', 'Selesai'];

  if (!validStatus.includes(status)) {
    req.flash('error', 'Status tidak valid.');
    return res.redirect(`/admin/aspirasi/${req.params.id}`);
  }

  db.prepare(`
    UPDATE aspirasi SET status = ?, umpan_balik = ?, tanggal_update = CURRENT_TIMESTAMP
    WHERE id_aspirasi = ?
  `).run(status, umpan_balik || null, req.params.id);

  req.flash('success', 'Umpan balik berhasil disimpan.');
  res.redirect(`/admin/aspirasi/${req.params.id}`);
});

router.get('/histori', (req, res) => {
  const histori = db.prepare(`
    SELECT a.id_aspirasi, a.status, a.umpan_balik, a.tanggal_update,
           ia.lokasi, ia.ket, ia.tanggal,
           s.nama, s.kelas, s.nis,
           k.nama_kategori
    FROM aspirasi a
    JOIN input_aspirasi ia ON a.id_pelaporan = ia.id_pelaporan
    JOIN siswa s ON ia.nis = s.nis
    JOIN kategori k ON ia.id_kategori = k.id_kategori
    WHERE a.status = 'Selesai'
    ORDER BY a.tanggal_update DESC
  `).all();

  res.render('admin/histori', {
    title: 'Histori Aspirasi',
    user: req.session.user,
    histori,
    error: req.flash('error'),
    success: req.flash('success')
  });
});

module.exports = router;
