const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../database/db');

router.get('/login', (req, res) => {
  if (req.session.user) {
    return res.redirect(req.session.user.role === 'admin' ? '/admin/dashboard' : '/siswa/dashboard');
  }
  res.render('auth/login', {
    title: 'Login',
    error: req.flash('error'),
    success: req.flash('success')
  });
});

router.post('/login', (req, res) => {
  const { role, username, password } = req.body;

  if (role === 'admin') {
    const admin = db.prepare('SELECT * FROM admin WHERE username = ?').get(username);
    if (!admin || !bcrypt.compareSync(password, admin.password)) {
      req.flash('error', 'Username atau password salah.');
      return res.redirect('/login');
    }
    req.session.user = { id: admin.id, username: admin.username, role: 'admin' };
    return res.redirect('/admin/dashboard');
  }

  if (role === 'siswa') {
    const siswa = db.prepare('SELECT * FROM siswa WHERE nis = ?').get(username);
    if (!siswa || !bcrypt.compareSync(password, siswa.password)) {
      req.flash('error', 'NIS atau password salah.');
      return res.redirect('/login');
    }
    req.session.user = { id: siswa.id, nis: siswa.nis, nama: siswa.nama, kelas: siswa.kelas, role: 'siswa' };
    return res.redirect('/siswa/dashboard');
  }

  req.flash('error', 'Role tidak valid.');
  res.redirect('/login');
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;
