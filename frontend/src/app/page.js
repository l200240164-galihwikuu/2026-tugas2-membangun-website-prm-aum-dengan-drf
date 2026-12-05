
import Link from "next/link";
import { getProfilSekolah } from "@/services/sekolahService";
import { getBerita } from "@/services/beritaService";
import { getFasilitas, getMediaUrl } from "@/services/akademikService";

export default async function Home() {
  const [sekolah, beritaData, fasilitasData] = await Promise.all([
    getProfilSekolah().catch(() => null),
    getBerita().catch(() => []),
    getFasilitas().catch(() => []),
  ]);

  const berita = Array.isArray(beritaData) ? beritaData : [];
  const fasilitas = Array.isArray(fasilitasData) ? fasilitasData : [];

  const beritaTerbaru = berita.slice(0, 3);
  const fasilitasTampil = fasilitas.slice(0, 6);

  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: sekolah?.background_hero
            ? `linear-gradient(rgba(10, 30, 50, 0.65), rgba(10, 30, 50, 0.65)), url("${getMediaUrl(sekolah.background_hero)}")`
            : undefined,
        }}
      >
        <div className="container hero-content">
          <span className="hero-label">
            SELAMAT DATANG DI WEBSITE RESMI
          </span>

          <h1>
            {sekolah?.nama_sekolah || "Website Sekolah"}
          </h1>

          <p>
            {sekolah?.deskripsi ||
              "Membangun generasi cerdas, berkarakter, dan berprestasi."}
          </p>

          <div className="hero-actions">
            <Link href="/profil" className="btn-primary">
              Mengenal Sekolah
            </Link>

            <Link href="/berita" className="btn-outline">
              Lihat Berita
            </Link>
          </div>
        </div>
      </section>

      <section className="news-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">INFORMASI TERKINI</span>
              <h2>Berita Sekolah</h2>
              <p>Informasi dan kegiatan terbaru dari sekolah kami.</p>
            </div>

            <Link href="/berita" className="view-all">
              Lihat Semua Berita →
            </Link>
          </div>

          {beritaTerbaru.length > 0 ? (
            <div className="news-grid">
              {beritaTerbaru.map((item) => (
                <article className="news-card" key={item.id}>
                  {item.gambar ? (
                    <img
                      src={getMediaUrl(item.gambar)}
                      alt={item.judul}
                      className="news-image"
                    />
                  ) : (
                    <div className="news-placeholder">
                      Berita Sekolah
                    </div>
                  )}

                  <div className="news-body">
                    <span className="news-date">
                      {item.tanggal_publikasi
                        ? new Date(item.tanggal_publikasi).toLocaleDateString(
                            "id-ID",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            }
                          )
                        : "Tanggal belum tersedia"}
                    </span>

                    <h3>{item.judul}</h3>
                    <p>{item.ringkasan}</p>

                    <Link
                      href={`/berita/${item.slug}`}
                      className="news-link"
                    >
                      Baca Selengkapnya →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-news">
              Belum ada berita yang dipublikasikan.
            </p>
          )}
        </div>
      </section>

      <section className="fasilitas-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">FASILITAS SEKOLAH</span>
              <h2>Fasilitas Kami</h2>
              <p>
                Beragam fasilitas pendukung untuk kenyamanan dan
                kesuksesan belajar peserta didik.
              </p>
            </div>

            <Link href="/fasilitas" className="view-all">
              Lihat Semua Fasilitas →
            </Link>
          </div>

          {fasilitasTampil.length > 0 ? (
            <div className="fasilitas-grid">
              {fasilitasTampil.map((item) => (
                <article className="fasilitas-card" key={item.id}>
                  {item.gambar ? (
                    <img
                      src={getMediaUrl(item.gambar)}
                      alt={item.nama}
                      className="fasilitas-image"
                    />
                  ) : (
                    <div className="fasilitas-placeholder">
                      Fasilitas Sekolah
                    </div>
                  )}

                  <div className="fasilitas-body">
                    <h3>{item.nama}</h3>
                    {item.deskripsi && (
                      <p className="fasilitas-description">
                        {item.deskripsi}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-news">
              Belum ada fasilitas yang tersedia.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
