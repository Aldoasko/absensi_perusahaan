'use client';
import { useEffect, useState } from 'react';

const kosong = { nip: '', nama: '', jabatan: '', departemen: '', email: '', telepon: '' };

export default function PegawaiPage() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(kosong);
  const [editId, setEditId] = useState(null);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');

  const load = async () => {
    const res = await fetch('/api/pegawai?q=' + encodeURIComponent(q));
    setList(await res.json());
  };
  useEffect(() => { load(); }, [q]);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const simpan = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch(editId ? `/api/pegawai/${editId}` : '/api/pegawai', {
      method: editId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (!res.ok) return setError((await res.json()).error);
    batal();
    load();
  };

  const edit = (p) => {
    setEditId(p.id);
    setForm({ nip: p.nip, nama: p.nama, jabatan: p.jabatan, departemen: p.departemen, email: p.email || '', telepon: p.telepon || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const batal = () => { setEditId(null); setForm(kosong); setError(''); };

  const hapus = async (p) => {
    if (!confirm(`Hapus ${p.nama}? Riwayat absensinya ikut terhapus.`)) return;
    await fetch(`/api/pegawai/${p.id}`, { method: 'DELETE' });
    load();
  };

  return (
    <>
      <h1>Data Pegawai</h1>
      <p className="subtitle">Kelola data karyawan perusahaan</p>

      <form className="form-grid card" onSubmit={simpan}>
        <input name="nip" placeholder="NIP" value={form.nip} onChange={ubah} required />
        <input name="nama" placeholder="Nama lengkap" value={form.nama} onChange={ubah} required />
        <input name="jabatan" placeholder="Jabatan" value={form.jabatan} onChange={ubah} required />
        <input name="departemen" placeholder="Departemen" value={form.departemen} onChange={ubah} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={ubah} />
        <input name="telepon" placeholder="Telepon" value={form.telepon} onChange={ubah} />
        <div className="aksi-form">
          <button className="btn" type="submit">{editId ? 'Simpan perubahan' : '+ Tambah pegawai'}</button>
          {editId && <button className="btn btn-abu" type="button" onClick={batal}>Batal</button>}
        </div>
        {error && <p className="error">{error}</p>}
      </form>

      <div className="card">
        <input className="cari" placeholder="Cari nama, NIP, atau departemen…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="scroll-x">
          <table>
            <thead><tr><th>NIP</th><th>Nama</th><th>Jabatan</th><th>Departemen</th><th>Kontak</th><th>Aksi</th></tr></thead>
            <tbody>
              {list.length === 0 && <tr><td colSpan="6" className="kosong">Belum ada pegawai. Tambahkan lewat formulir di atas.</td></tr>}
              {list.map((p) => (
                <tr key={p.id}>
                  <td>{p.nip}</td><td>{p.nama}</td><td>{p.jabatan}</td><td>{p.departemen}</td>
                  <td>{p.email || '-'}<br /><small>{p.telepon || ''}</small></td>
                  <td className="aksi">
                    <button className="btn-kecil" onClick={() => edit(p)}>Edit</button>
                    <button className="btn-hapus" onClick={() => hapus(p)}>Hapus</button>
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
