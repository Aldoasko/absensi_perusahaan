// Query SELECT absensi (digabung dengan pegawai) yang dipakai route absensi dan dashboard.
// Alias kolom dibuat camelCase dan jam diformat HH:mm agar cocok dengan frontend.
const SELECT = `
  SELECT a.id, a.pegawai_id AS pegawaiId,
         DATE_FORMAT(a.tanggal, '%Y-%m-%d') AS tanggal,
         TIME_FORMAT(a.jam_masuk, '%H:%i')  AS jamMasuk,
         TIME_FORMAT(a.jam_pulang, '%H:%i') AS jamPulang,
         a.status, a.keterangan,
         p.nama AS pNama, p.nip AS pNip, p.departemen AS pDepartemen
  FROM absensi a
  JOIN pegawai p ON p.id = a.pegawai_id`;

const bentuk = ({ pNama, pNip, pDepartemen, ...a }) => ({
  ...a,
  pegawai: { nama: pNama, nip: pNip, departemen: pDepartemen },
});

module.exports = { SELECT, bentuk };
