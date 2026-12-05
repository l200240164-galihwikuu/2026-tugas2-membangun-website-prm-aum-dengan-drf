import api from "@/lib/api";

export async function getProfilSekolah() {
  try {
    const response = await api.get("/sekolah/profil/");
    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );

    return null;
  }
}