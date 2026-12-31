-- Struktur database Absensi Perusahaan (MySQL / MariaDB)
CREATE DATABASE IF NOT EXISTS absensi_perusahaan
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE absensi_perusahaan;

CREATE TABLE IF NOT EXISTS pegawai (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nip         VARCHAR(30)  NOT NULL,
  nama        VARCHAR(100) NOT NULL,
  jabatan     VARCHAR(100) NOT NULL,
  departemen  VARCHAR(100) NOT NULL,
  email       VARCHAR(100) NULL,
  telepon     VARCHAR(30)  NULL,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_pegawai_nip (nip)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS absensi (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  pegawai_id  INT UNSIGNED NOT NULL,
  tanggal     DATE         NOT NULL,
  jam_masuk   TIME         NULL,
  jam_pulang  TIME         NULL,
  status      ENUM('Hadir','Izin','Sakit','Alpha') NOT NULL DEFAULT 'Hadir',
  keterangan  VARCHAR(255) NULL,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  -- satu pegawai hanya boleh punya satu catatan per tanggal
  UNIQUE KEY uq_absensi_pegawai_tanggal (pegawai_id, tanggal),
  KEY idx_absensi_tanggal (tanggal),
  -- hapus pegawai = riwayat absensinya ikut terhapus
  CONSTRAINT fk_absensi_pegawai FOREIGN KEY (pegawai_id)
    REFERENCES pegawai (id) ON DELETE CASCADE
) ENGINE=InnoDB;
