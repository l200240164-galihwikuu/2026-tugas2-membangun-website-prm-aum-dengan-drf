
import { getBerita } from "@/services/beritaService";
import BeritaList from "@/components/BeritaList";

export default async function BeritaPage() {
  const berita = await getBerita();

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">INFORMASI TERKINI</span>
          <h1>Berita Sekolah</h1>
          <p>
            Informasi, kegiatan, dan berbagai kabar terbaru dari sekolah.
          </p>
        </div>
      </section>

      <section className="news-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">KABAR SEKOLAH</span>
              <h2>Semua Berita</h2>
              <p>Temukan informasi terbaru seputar kegiatan sekolah.</p>
            </div>
          </div>

          <BeritaList beritaAwal={berita} />
        </div>
      </section>
    </>
  );
}
