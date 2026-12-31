const router = require('express').Router();
const db = require('../db');
const { SELECT, bentuk } = require('../lib/absensiQuery');

// Ringkasan untuk satu tanggal (default: hari ini menurut server)
router.get('/', async (req, res, next) => {
  try {
    const tanggal = req.query.tanggal || new Date().toISOString().slice(0, 10);
    const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM pegawai');
    const [rows] = await db.query(`${SELECT} WHERE a.tanggal = ? ORDER BY a.jam_masuk`, [tanggal]);
    res.json({ tanggal, totalPegawai: total, absensi: rows.map(bentuk) });
  } catch (e) { next(e); }
});

module.exports = router;
