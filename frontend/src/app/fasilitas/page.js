
import { getFasilitas, getMediaUrl } from "@/services/akademikService";
import Link from "next/link";

export default async function FasilitasPage() {
  const fasilitas = await getFasilitas();

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">FASILITAS SEKOLAH</span>
          <h1>Fasilitas Kami</h1>
          <p>
            Beragam fasilitas pendukung untuk kenyamanan dan
            kesuksesan belajar peserta didik.
          </p>
        </div>
      </section>

      <section className="extracurricular-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">DAFTAR FASILITAS</span>
              <h2>Semua Fasilitas</h2>
              <p>
                Temukan fasilitas yang tersedia di lingkungan sekolah kami.
              </p>
            </div>
          </div>

          {fasilitas.length > 0 ? (
            <div className="fasilitas-grid">
              {fasilitas.map((item) => (
                <article className="fasilitas-card" key={item.id}>
                  {item.gambar ? (
                    <Link href={`/fasilitas/${item.slug}`}>
                      <img
                        src={getMediaUrl(item.gambar)}
                        alt={item.nama}
                        className="fasilitas-image"
                      />
                    </Link>
                  ) : (
                    <div className="fasilitas-placeholder">
                      Fasilitas Sekolah
                    </div>
                  )}

                  <div className="fasilitas-body">
                    <Link href={`/fasilitas/${item.slug}`}>
                      <h3>{item.nama}</h3>
                    </Link>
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
