
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFasilitasDetail, getMediaUrl } from "@/services/akademikService";

export default async function FasilitasDetailPage({ params }) {
  const { slug } = await params;
  const fasilitas = await getFasilitasDetail(slug);

  if (!fasilitas) {
    notFound();
  }

  return (
    <section className="article-section">
      <div className="container article-container">
        <Link href="/fasilitas" className="article-back">
          ← Kembali ke Daftar Fasilitas
        </Link>

        <article className="article-content">
          <span className="section-label">FASILITAS SEKOLAH</span>

          <h1>{fasilitas.nama}</h1>

          {fasilitas.gambar && (
            <img
              src={getMediaUrl(fasilitas.gambar)}
              alt={fasilitas.nama}
              className="article-image"
            />
          )}

          {fasilitas.deskripsi && (
            <div className="article-body">
              {fasilitas.deskripsi}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
