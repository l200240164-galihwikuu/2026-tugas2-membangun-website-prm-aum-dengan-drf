
import Link from "next/link";
import { getProfilSekolah } from "@/services/sekolahService";

export default async function Footer() {
  const sekolah = await getProfilSekolah();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-about">
          <h3>{sekolah?.nama_sekolah || "Website Sekolah"}</h3>
          <p>
            {sekolah?.deskripsi ||
              "Website resmi sekolah sebagai media informasi dan komunikasi."}
          </p>
        </div>

        <div className="footer-navigation">
          <h4>Navigasi</h4>
          <Link href="/">Beranda</Link>
          <Link href="/profil">Profil Sekolah</Link>
          <Link href="/berita">Berita</Link>
          <Link href="/ekstrakurikuler">Ekstrakurikuler</Link>
          <Link href="/kontak">Kontak</Link>
        </div>

        <div className="footer-contact">
          <h4>Hubungi Kami</h4>
          <p>Email: {sekolah?.email || "-"}</p>
          <p>Telepon: {sekolah?.nomor_telepon || "-"}</p>
          <p>Alamat: {sekolah?.alamat || "-"}</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()}{" "}
          {sekolah?.nama_sekolah || "Website Sekolah"}.
          Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
