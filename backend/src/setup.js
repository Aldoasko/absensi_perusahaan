// Membuat database + tabel + data contoh dari folder sql/
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });
  for (const file of ['schema.sql', 'seed.sql']) {
    await conn.query(fs.readFileSync(path.join(__dirname, '..', 'sql', file), 'utf8'));
    console.log('OK  ' + file);
  }
  await conn.end();
  console.log('Database siap.');
})().catch((e) => {
  console.error('Gagal setup database:', e.message);
  process.exit(1);
});
