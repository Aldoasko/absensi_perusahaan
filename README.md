# Absensi Perusahaan

Aplikasi absensi dan data pegawai dengan CRUD lengkap. Frontend, backend, dan database dipisah.

| Bagian | Teknologi | Port |
|---|---|---|
| `frontend/` | Next.js 14 + React 18 (JavaScript) | 3000 |
| `backend/` | Node.js + Express (REST API) + driver `mysql2` (SQL murni) | 4000 |
| Database | MySQL / MariaDB | 3306 |

## Persiapan
- Node.js 18.11 atau lebih baru
- MySQL atau MariaDB yang sudah berjalan (contoh: XAMPP, Laragon, atau MySQL Server)

## Menjalankan (buka dua terminal)

**Terminal 1: Backend**
```bash
cd backend
npm install
# sesuaikan koneksi database di file backend/.env (DB_USER, DB_PASSWORD)
npm run setup     # membuat database, tabel, dan data contoh dari folder sql/
npm run dev       # http://localhost:4000
```

**Terminal 2: Frontend**
```bash
cd frontend
npm install
npm run dev       # http://localhost:3000
```

Buka http://localhost:3000. Frontend meneruskan permintaan `/api/*` ke backend lewat
`frontend/next.config.js`. Kalau backend ada di alamat lain, buat `frontend/.env.local`
berisi `BACKEND_URL=http://alamat-backend`.

### Alternatif: import SQL manual
Tanpa `npm run setup`, Anda bisa mengimpor `backend/sql/schema.sql` lalu `backend/sql/seed.sql`
lewat phpMyAdmin atau perintah:
```bash
mysql -u root -p < backend/sql/schema.sql
mysql -u root -p < backend/sql/seed.sql
```

## Struktur
```
absensi-perusahaan/
├── backend/
│   ├── .env                      koneksi database (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
│   ├── sql/schema.sql            struktur tabel pegawai & absensi
│   ├── sql/seed.sql              data contoh
│   └── src/
│       ├── server.js             entry point Express
│       ├── db.js                 pool koneksi MySQL
│       ├── setup.js              menjalankan schema.sql + seed.sql
│       ├── lib/absensiQuery.js   query SELECT absensi (JOIN pegawai)
│       └── routes/               pegawai.js, absensi.js, dashboard.js (query SQL ada di sini)
└── frontend/
    ├── next.config.js            proxy /api ke backend
    ├── app/                      halaman: Dashboard, pegawai, absensi + CSS
    ├── components/               Navbar, StatusBadge
    └── lib/tanggal.js            helper tanggal/jam (WIB)
```

## Tabel database
- `pegawai`: id, nip (unik), nama, jabatan, departemen, email, telepon
- `absensi`: id, pegawai_id (relasi ke pegawai, ON DELETE CASCADE), tanggal, jam_masuk, jam_pulang,
  status (Hadir/Izin/Sakit/Alpha), keterangan. Kombinasi pegawai_id + tanggal unik.

## Endpoint API
| Method | URL | Fungsi |
|---|---|---|
| GET | /api/pegawai?q= | Daftar / cari pegawai |
| POST | /api/pegawai | Tambah pegawai |
| PUT | /api/pegawai/:id | Ubah pegawai |
| DELETE | /api/pegawai/:id | Hapus pegawai |
| GET | /api/absensi?tanggal=YYYY-MM-DD | Daftar absensi |
| POST | /api/absensi | Catat absensi (jamMasuk, jamPulang opsional) |
| PUT | /api/absensi/:id | Ubah absensi |
| DELETE | /api/absensi/:id | Hapus absensi |
| GET | /api/dashboard?tanggal= | Ringkasan satu hari |
| GET | /api/health | Cek backend hidup |
