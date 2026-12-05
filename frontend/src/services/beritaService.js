import api from "@/lib/api";

export async function getBerita(search = "") {
  try {
    const response = await api.get("/berita/", {
      params: search ? { search } : {},
    });

    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );
    return [];
  }
}

export async function getBeritaDetail(slug) {
  try {
    const response = await api.get(`/berita/${slug}/`);
    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );
    return null;
  }
}
