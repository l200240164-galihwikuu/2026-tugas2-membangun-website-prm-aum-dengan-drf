
"use client";

import { useState } from "react";
import { kirimPesanKontak } from "@/services/kontakService";

const initialForm = {
  nama: "",
  email: "",
  subjek: "",
  pesan: "",
};

export default function FormKontak() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [notifikasi, setNotifikasi] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setNotifikasi(null);

    const hasil = await kirimPesanKontak(form);

    if (hasil.success) {
      setForm(initialForm);
      setNotifikasi({
        type: "success",
        message: "Pesan berhasil dikirim. Terima kasih telah menghubungi kami.",
      });
    } else {
      setNotifikasi({
        type: "error",
        message: "Pesan gagal dikirim. Periksa kembali data Anda dan coba lagi.",
      });
    }

    setLoading(false);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {notifikasi && (
        <div className={`contact-alert ${notifikasi.type}`}>
          {notifikasi.message}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="nama">Nama Lengkap</label>
        <input
          type="text"
          id="nama"
          name="nama"
          placeholder="Masukkan nama lengkap"
          value={form.nama}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Alamat Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="contoh@email.com"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="subjek">Subjek</label>
        <input
          type="text"
          id="subjek"
          name="subjek"
          placeholder="Masukkan subjek pesan"
          value={form.subjek}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="pesan">Isi Pesan</label>
        <textarea
          id="pesan"
          name="pesan"
          rows="6"
          placeholder="Tuliskan pesan Anda..."
          value={form.pesan}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        className="contact-submit"
        disabled={loading}
      >
        {loading ? "Mengirim Pesan..." : "Kirim Pesan"}
      </button>
    </form>
  );
}
