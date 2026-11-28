export const KAT = {
  Makanan: { ikon: "🍜", warna: "#f59e0b" },
  Transport: { ikon: "🚌", warna: "#3b82f6" },
  Belanja: { ikon: "🛍️", warna: "#a855f7" },
  Hiburan: { ikon: "🎬", warna: "#ec4899" },
  Lainnya: { ikon: "📦", warna: "#94a3b8" },
};
export const NAMA_KAT = Object.keys(KAT);

export const formatRupiah = (angka) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);

export const formatTanggal = (ms) =>
  new Date(ms).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
