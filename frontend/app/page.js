'use client';
import { useEffect, useState } from 'react';
import StatusBadge from '@/components/StatusBadge';
import { hariIni, formatTanggal } from '@/lib/tanggal';

export default function Dashboard() {
  const [d, setD] = useState(null);
  const [error, setError] = useState('');
  const tanggal = hariIni();

  useEffect(() => {
    fetch('/api/dashboard?tanggal=' + tanggal)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setD)
      .catch(() => setError('Tidak bisa terhubung ke backend. Pastikan backend berjalan di port 4000.'));
  }, [tanggal]);

  if (error) return <p className="error">{error}</p>;
  if (!d) return <p className="subtitle">Memuat…</p>;

  const hitung = { Hadir: 0, Izin: 0, Sakit: 0, Alpha: 0 };
  d.absensi.forEach((a) => hitung[a.status]++);

  return (
    <>
      <h1>Dashboard</h1>
      <p className="subtitle">{formatTanggal(tanggal)}</p>

      <div className="ringkasan">
        <div className="ringkasan-item"><div className="angka">{d.totalPegawai}</div><div className="label">Total pegawai</div></div>
        {Object.entries(hitung).map(([s, n]) => (
          <div className="ringkasan-item" key={s}><div className="angka">{n}</div><div className="label">{s}</div></div>
        ))}
        <div className="ringkasan-item"><div className="angka">{d.totalPegawai - d.absensi.length}</div><div className="label">Belum absen</div></div>
      </div>

      <section className="card">
        <h2>Absensi hari ini</h2>
        <div className="scroll-x">
          <table>
            <thead><tr><th>Nama</th><th>Departemen</th><th>Jam masuk</th><th>Jam pulang</th><th>Status</th></tr></thead>
            <tbody>
              {d.absensi.length === 0 && <tr><td colSpan="5" className="kosong">Belum ada absensi hari ini. Catat lewat menu Absensi.</td></tr>}
              {d.absensi.map((a) => (
                <tr key={a.id}>
                  <td>{a.pegawai.nama}</td><td>{a.pegawai.departemen}</td><td>{a.jamMasuk || '-'}</td><td>{a.jamPulang || '-'}</td>
                  <td><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
