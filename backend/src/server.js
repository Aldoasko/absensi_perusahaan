require('dotenv').config();
const express = require('express');
const cors = require('cors');

const pegawaiRoutes = require('./routes/pegawai');
const absensiRoutes = require('./routes/absensi');
const dashboardRoutes = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/pegawai', pegawaiRoutes);
app.use('/api/absensi', absensiRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Penanganan error umum
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Terjadi kesalahan pada server.' });
});

app.listen(PORT, () => console.log(`Backend berjalan di http://localhost:${PORT}`));
