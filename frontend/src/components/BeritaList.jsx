
"use client";

import { useState } from "react";
import Link from "next/link";
import { getBerita } from "@/services/beritaService";
import { getMediaUrl } from "@/services/akademikService";

export default function BeritaList({ beritaAwal }) {
  const [berita, setBerita] = useState(beritaAwal);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch(event) {
    event.preventDefault();
    setLoading(true);

    const hasil = await getBerita(keyword);
    setBerita(hasil);

    setLoading(false);
  }

  function formatTanggal(tanggal) {
    if (!tanggal) return "Tanggal belum tersedia";

    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <>
      <form className="news-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Cari berita sekolah..."
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Mencari..." : "Cari"}
        </button>
      </form>

      {berita.length > 0 ? (
        <div className="news-grid">
          {berita.map((item) => (
            <article className="news-card" key={item.id}>
              {item.gambar ? (
                <img
                  src={getMediaUrl(item.gambar)}
                  alt={item.judul}
                  className="news-image"
                />
              ) : (
                <div className="news-placeholder">Berita Sekolah</div>
              )}

              <div className="news-body">
                <span className="news-date">
                  {formatTanggal(item.tanggal_publikasi)}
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
          {loading
            ? "Sedang mencari berita..."
            : "Berita tidak ditemukan."}
        </p>
      )}
    </>
  );
}
