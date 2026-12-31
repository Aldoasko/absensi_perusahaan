import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = { title: 'Absensi Perusahaan', description: 'Sistem absensi dan data pegawai' };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
