require('dotenv').config();
const mysql = require('mysql2/promise');

// Pool koneksi MySQL, dipakai bersama oleh semua route
module.exports = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'absensi_perusahaan',
  waitForConnections: true,
  connectionLimit: 10,
});
