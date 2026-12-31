'use client';
import { useEffect, useState } from 'react';
import StatusBadge from '@/components/StatusBadge';
import { hariIni, jamSekarang } from '@/lib/tanggal';

const awal = () => ({ pegawaiId: '', tanggal: hariIni(), jamMasuk: jamSekarang(), jamPulang: '', status: 'Hadir', keterangan: '' });

export default function AbsensiPage() {
  const [pegawai, setPegawai] = useState([]);
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState(hariIni());
  const [form, setForm] = useState(awal());
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    const res = await fetch('/api/absensi' + (filter ? `?tanggal=${filter}` : ''));
    setList(await res.json());
  };
  useEffect(() => { fetch('/api/pegawai').then((r) => r.json()).then(setPegawai); }, []);
  useEffect(() => { load(); }, [filter]);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const simpan = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch(editId ? `/api/absensi/${editId}` : '/api/absensi', {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (!res.ok) return setError((await res.json()).error);
    batal();
    load();
  };

  const edit = (a) => {
    setEditId(a.id);
    setForm({ pegawaiId: a.pegawaiId, tanggal: a.tanggal, jamMasuk: a.jamMasuk || '', jamPulang: a.jamPulang || '', status: a.status, keterangan: a.keterangan || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const batal = () => { setEditId(null); setForm(awal()); setError(''); };

  const pulang = async (a) => {
    setError('');
    const res = await fetch(`/api/absensi/${a.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pegawaiId: a.pegawaiId, tanggal: a.tanggal, status: a.status, jamMasuk: a.jamMasuk, keterangan: a.keterangan, jamPulang: jamSekarang() }),
    });
    if (!res.ok) setError((await res.json()).error);
    load();
  };

  const hapus = async (a) => {
    if (!confirm(`Hapus absensi ${a.pegawai.nama} tanggal ${a.tanggal}?`)) return;
    await fetch(`/api/absensi/${a.id}`, { method: 'DELETE' });
    load();
  };

  return (
    <>
      <h1>Absensi</h1>
      <p className="subtitle">Catat kehadiran harian pegawai</p>

      <form className="form-grid card" onSubmit={simpan}>
        <select name="pegawaiId" value={form.pegawaiId} onChange={ubah} required>
          <option value="">Pilih pegawai…</option>
          {pegawai.map((p) => <option key={p.id} value={p.id}>{p.nip} - {p.nama}</option>)}
        </select>
        <input name="tanggal" type="date" value={form.tanggal} onChange={ubah} required />
        <label className="fld">Jam masuk<input name="jamMasuk" type="time" value={form.jamMasuk} onChange={ubah} /></label>
        <label className="fld">Jam pulang<input name="jamPulang" type="time" value={form.jamPulang} onChange={ubah} /></label>
        <select name="status" value={form.status} onChange={ubah}>
          <option>Hadir</option><option>Izin</option><option>Sakit</option><option>Alpha</option>
        </select>
        <input name="keterangan" placeholder="Keterangan (opsional)" value={form.keterangan} onChange={ubah} />
        <div className="aksi-form">
          <button className="btn" type="submit">{editId ? 'Simpan perubahan' : '+ Catat absensi'}</button>
          {editId && <button className="btn btn-abu" type="button" onClick={batal}>Batal</button>}
        </div>
        {error && <p className="error">{error}</p>}
      </form>

      {error && !form.pegawaiId && <p className="error" style={{ marginBottom: 16 }}>{error}</p>}

      <div className="card">
        <div className="filter">
          <label>Tanggal: <input type="date" value={filter} onChange={(e) => setFilter(e.target.value)} /></label>
          <button className="btn-kecil" onClick={() => setFilter('')}>Tampilkan semua</button>
          <span>Total: {list.length} data</span>
        </div>
        <div className="scroll-x">
          <table>
            <thead><tr><th>Tanggal</th><th>Pegawai</th><th>Jam masuk</th><th>Jam pulang</th><th>Status</th><th>Keterangan</th><th>Aksi</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan="7" className="kosong">Belum ada data absensi untuk filter ini.</td></tr>}
              {list.map((a) => (
                <tr key={a.id}>
                  <td>{a.tanggal}</td><td>{a.pegawai.nama}<br /><small>{a.pegawai.departemen}</small></td>
                  <td>{a.jamMasuk || '-'}</td><td>{a.jamPulang || '-'}</td><td><StatusBadge status={a.status} /></td><td>{a.keterangan || '-'}</td>
                  <td className="aksi">
                    {a.status === 'Hadir' && !a.jamPulang && <button className="btn-kecil" onClick={() => pulang(a)}>Catat pulang</button>}
                    <button className="btn-kecil" onClick={() => edit(a)}>Edit</button>
                    <button className="btn-hapus" onClick={() => hapus(a)}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
