
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBeritaDetail } from "@/services/beritaService";
import { getMediaUrl } from "@/services/akademikService";

export default async function BeritaDetailPage({ params }) {
  const { slug } = await params;
  const berita = await getBeritaDetail(slug);

  if (!berita) {
    notFound();
  }

  const tanggal = berita.tanggal_publikasi
    ? new Date(berita.tanggal_publikasi).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Tanggal belum tersedia";

  return (
    <section className="article-section">
      <div className="container article-container">
        <Link href="/berita" className="article-back">
          ← Kembali ke Berita
        </Link>

        <article className="article-content">
          <span className="section-label">BERITA SEKOLAH</span>

          <h1>{berita.judul}</h1>

          <p className="article-date">{tanggal}</p>

          {berita.gambar && (
            <img
              src={getMediaUrl(berita.gambar)}
              alt={berita.judul}
              className="article-image"
            />
          )}

          <p className="article-summary">{berita.ringkasan}</p>

          <div className="article-body">
            {berita.isi}
          </div>
        </article>
      </div>
    </section>
  );
}
