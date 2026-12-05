import api from "@/lib/api";

export async function kirimPesanKontak(data) {
  try {
    const response = await api.post("/kontak/", data);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );

    return {
      success: false,
      errors: null,
    };
  }
}
