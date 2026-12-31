const router = require('express').Router();
const db = require('../db');

const KOLOM = 'id, nip, nama, jabatan, departemen, email, telepon';
const lengkap = (b) => b.nip?.trim() && b.nama?.trim() && b.jabatan?.trim() && b.departemen?.trim();
const nilai = (b) => [b.nip.trim(), b.nama.trim(), b.jabatan.trim(), b.departemen.trim(), b.email || null, b.telepon || null];
const WAJIB = 'NIP, nama, jabatan, dan departemen wajib diisi.';
const NIP_KEMBAR = 'NIP sudah dipakai pegawai lain.';

const ambil = async (id) => (await db.query(`SELECT ${KOLOM} FROM pegawai WHERE id = ?`, [id]))[0][0];

// READ - daftar + pencarian
router.get('/', async (req, res, next) => {
  try {
    const like = `%${req.query.q || ''}%`;
    const [rows] = await db.query(
      `SELECT ${KOLOM} FROM pegawai WHERE nama LIKE ? OR nip LIKE ? OR departemen LIKE ? ORDER BY nama`,
      [like, like, like]
    );
    res.json(rows);
  } catch (e) { next(e); }
});

// CREATE
router.post('/', async (req, res, next) => {
  if (!lengkap(req.body)) return res.status(400).json({ error: WAJIB });
  try {
    const [r] = await db.query(
      'INSERT INTO pegawai (nip, nama, jabatan, departemen, email, telepon) VALUES (?, ?, ?, ?, ?, ?)',
      nilai(req.body)
    );
    res.status(201).json(await ambil(r.insertId));
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: NIP_KEMBAR });
    next(e);
  }
});

// UPDATE
router.put('/:id', async (req, res, next) => {
  if (!lengkap(req.body)) return res.status(400).json({ error: WAJIB });
  try {
    const [r] = await db.query(
      'UPDATE pegawai SET nip = ?, nama = ?, jabatan = ?, departemen = ?, email = ?, telepon = ? WHERE id = ?',
      [...nilai(req.body), req.params.id]
    );
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Pegawai tidak ditemukan.' });
    res.json(await ambil(req.params.id));
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: NIP_KEMBAR });
    next(e);
  }
});

// DELETE (riwayat absensi pegawai ikut terhapus lewat ON DELETE CASCADE)
router.delete('/:id', async (req, res, next) => {
  try {
    const [r] = await db.query('DELETE FROM pegawai WHERE id = ?', [req.params.id]);
    if (r.affectedRows === 0) return res.status(404).json({ error: 'Pegawai tidak ditemukan.' });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

module.exports = router;
