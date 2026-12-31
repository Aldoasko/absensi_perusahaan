'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menu = [
  { href: '/', label: 'Dashboard' },
  { href: '/pegawai', label: 'Data Pegawai' },
  { href: '/absensi', label: 'Absensi' },
];

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <strong className="brand">📋 Absensi Perusahaan</strong>
        <nav>
          {menu.map((m) => (
            <Link key={m.href} href={m.href} className={path === m.href ? 'aktif' : ''}>
              {m.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
