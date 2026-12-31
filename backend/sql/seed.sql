-- Data contoh (aman dijalankan berulang)
USE absensi_perusahaan;

INSERT IGNORE INTO pegawai (nip, nama, jabatan, departemen, email, telepon) VALUES
  ('P001', 'Budi Santoso', 'Manager',    'Operasional', 'budi@perusahaan.id', '0812000001'),
  ('P002', 'Siti Aminah',  'Staf HRD',   'HRD',         'siti@perusahaan.id', '0812000002'),
  ('P003', 'Andi Wijaya',  'Programmer', 'IT',          'andi@perusahaan.id', '0812000003');
