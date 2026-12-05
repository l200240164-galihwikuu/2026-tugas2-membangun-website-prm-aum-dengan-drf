
"use client";

import Link from "next/link";
import { getMediaUrl } from "@/services/akademikService";

const navLinks = [
  { label: "Berita", href: "/berita" },
  { label: "Ekstrakurikuler", href: "/ekstrakurikuler" },
  { label: "Kontak", href: "/kontak" },
];

export default function Navbar({ sekolah }) {
  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link href="/" className="navbar-brand">
          {sekolah?.logo ? (
            <img
              src={getMediaUrl(sekolah.logo)}
              alt={`Logo ${sekolah.nama_sekolah}`}
              className="brand-image"
            />
          ) : (
            <div className="brand-logo">S</div>
          )}

          <div className="brand-text">
            <strong>
              {sekolah?.nama_sekolah || "Website Sekolah"}
            </strong>
            <span>
              {sekolah?.nama_singkat || "Portal Informasi Sekolah"}
            </span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link href="/" className="nav-link">
            Beranda
          </Link>

          <div className="nav-dropdown">
            <button type="button" className="nav-dropdown-toggle">
              Profil
              <span className="arrow">▼</span>
            </button>

            <div className="nav-dropdown-menu">
              <Link href="/profil" className="dropdown-link">
                Profil Sekolah
              </Link>

              <Link href="/guru" className="dropdown-link">
                Guru dan Tenaga Pendidik
              </Link>
            </div>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
