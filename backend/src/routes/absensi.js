const router = require('express').Router();
const db = require('../db');
const { SELECT, bentuk } = require('../lib/absensiQuery');

const STATUS = ['Hadir', 'Izin', 'Sakit', 'Alpha'];
const DUPLIKAT = 'Pegawai ini sudah punya catatan absensi di tanggal tersebut.';

// Validasi bersama untuk POST dan PUT. Mengembalikan pesan error atau null.
const validasi = (b) => {
  if (!b.pegawaiId || !b.tanggal || !b.status) return 'Pegawai, tanggal, dan status wajib diisi.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.tanggal)) return 'Format tanggal tidak valid.';
  if (!STATUS.includes(b.status)) return 'Status tidak valid.';
  if (b.jamMasuk && b.jamPulang && b.jamPulang < b.jamMasuk) return 'Jam pulang tidak boleh lebih awal dari jam masuk.';
  return null;
};

const nilai = (b) => [Number(b.pegawaiId), b.tanggal, b.jamMasuk || null, b.jamPulang || null, b.status, b.keterangan || null];

const ambil = async (id) => bentuk((await db.query(`${SELECT} WHERE a.id = ?`, [id]))[0][0]);

const tangani = (e, res, next) => {
  if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: DUPLIKAT });
  if (e.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ error: 'Pegawai tidak ditemukan.' });
  next(e);
};

// READ - bisa difilter per tanggal
router.get('/', async (req, res, next) => {
  try {
    const { tanggal } = req.query;
    const [rows] = tanggal
      ? await db.query(`${SELECT} WHERE a.tanggal = ? ORDER BY a.jam_masuk`, [tanggal])
      : await db.query(`${SELECT} ORDER BY a.tanggal DESC, a.jam_masuk`);
    res.json(rows.map(bentuk));
  } catch (e) { next(e); }
});

// CREATE
router.post('/', async (req, res, next) => {
  const err = validasi(req.body);
  if (err) return res.status(400).json({ error: err });
  try {
    const [r] = await db.query(
      'INSERT INTO absensi (pegawai_id, tanggal, jam_masuk, jam_pulang, status, keterangan) VALUES (?, ?, ?, ?, ?, ?)',
      nilai(req.body)
    );
    res.status(201).json(await ambil(r.insertId));
  } catch (e) { tangani(e, res, next); }
});

// UPDATE
router.put('/:id', async (req, res, next) => {
  const err = validasi(req.body);
  if (err) return res.status(400).json({ error: err });
  try {
    const [r] = await db.query(
      'UPDATE absensi SET pegawai_id = ?, tanggal = ?, jam_masuk = ?, jam_pulang = ?, status = ?, keterangan = ? WHERE id = ?',
      [...nilai(req.body), req.params.id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Data absensi tidak ditemukan.' });
    res.json(await ambil(req.params.id));
  } catch (e) { tangani(e, res, next); }
});

// DELETE
router.delete('/:id', async (req, res, next) => {
  try {
    const [r] = await db.query('DELETE FROM absensi WHERE id = ?', [req.params.id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Data absensi tidak ditemukan.' });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

module.exports = router;
