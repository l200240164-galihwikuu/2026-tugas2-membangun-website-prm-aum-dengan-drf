
import { getProfilSekolah } from "@/services/sekolahService";
import { getMediaUrl } from "@/services/akademikService";

export default async function ProfilPage() {
  const sekolah = await getProfilSekolah();

  if (!sekolah) {
    return (
      <section className="container profile-error">
        <h1>Profil Sekolah</h1>
        <p>Data profil sekolah belum dapat ditampilkan.</p>
      </section>
    );
  }

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">TENTANG KAMI</span>
          <h1>Profil Sekolah</h1>
          <p>Mengenal lebih dekat {sekolah.nama_sekolah}</p>
        </div>
      </section>

      <section className="profile-section">
        <div className="container">
          <div className="profile-identity">
            <div className="profile-logo">
              {sekolah.logo ? (
                <img src={getMediaUrl(sekolah.logo)} alt={`Logo ${sekolah.nama_sekolah}`} />
              ) : (
                <div className="profile-logo-placeholder">
                  {sekolah.nama_singkat?.charAt(0) || "S"}
                </div>
              )}
            </div>

            <div>
              <span className="section-label">IDENTITAS SEKOLAH</span>
              <h2>{sekolah.nama_sekolah}</h2>
              <p>{sekolah.alamat || "Alamat belum tersedia."}</p>
            </div>
          </div>

          <div className="profile-intro">
            <span className="section-label">SAMBUTAN SEKOLAH</span>
            <h2>Tentang Sekolah</h2>
            <p>{sekolah.deskripsi || "Deskripsi sekolah belum tersedia."}</p>
          </div>

          <div className="profile-history">
            <span className="section-label">PERJALANAN KAMI</span>
            <h2>Sejarah Sekolah</h2>
            <p>{sekolah.sejarah || "Informasi sejarah belum tersedia."}</p>
          </div>

          <div className="profile-values">
            <article className="value-card">
              <div className="value-icon">◎</div>
              <h2>Visi</h2>
              <p>{sekolah.visi || "Informasi visi belum tersedia."}</p>
            </article>

            <article className="value-card">
              <div className="value-icon">✦</div>
              <h2>Misi</h2>
              <p>{sekolah.misi || "Informasi misi belum tersedia."}</p>
            </article>
          </div>

          <div className="school-contact">
            <span className="section-label">INFORMASI KONTAK</span>
            <h2>Hubungi Sekolah</h2>

            <div className="contact-grid">
              <div className="contact-card">
                <span>Email</span>
                <p>{sekolah.email || "-"}</p>
              </div>

              <div className="contact-card">
                <span>Nomor Telepon</span>
                <p>{sekolah.nomor_telepon || "-"}</p>
              </div>

              <div className="contact-card">
                <span>Alamat</span>
                <p>{sekolah.alamat || "-"}</p>
              </div>
            </div>

            {sekolah.google_maps_url && (
            <>
                <div className="maps-embed">
                <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    sekolah.alamat
                    )}&output=embed`}
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Lokasi ${sekolah.nama_sekolah}`}
                />
                </div>
                <a
                href={sekolah.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-link"
                >
                Lihat Lokasi Sekolah →
                </a>
            </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
