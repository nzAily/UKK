function requireLogin(req, res, next) {
  if (!req.session.user) {
    req.flash('error', 'Silakan login terlebih dahulu.');
    return res.redirect('/login');
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    req.flash('error', 'Akses ditolak.');
    return res.redirect('/login');
  }
  next();
}

function requireSiswa(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'siswa') {
    req.flash('error', 'Akses ditolak.');
    return res.redirect('/login');
  }
  next();
}

module.exports = { requireLogin, requireAdmin, requireSiswa };
