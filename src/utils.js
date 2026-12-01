export const KATEGORI = [
  { nama: "Makanan", ikon: "🍜", warna: "#f59e0b" },
  { nama: "Transport", ikon: "🚌", warna: "#3b82f6" },
  { nama: "Belanja", ikon: "🛍️", warna: "#ec4899" },
  { nama: "Tagihan", ikon: "💡", warna: "#8b5cf6" },
  { nama: "Hiburan", ikon: "🎮", warna: "#10b981" },
  { nama: "Lainnya", ikon: "📦", warna: "#6b7280" },
];

export const infoKategori = (nama) =>
  KATEGORI.find((k) => k.nama === nama) || KATEGORI[KATEGORI.length - 1];

export const rupiah = (n) => "Rp " + Number(n).toLocaleString("id-ID");

export const tanggal = (iso) =>
  iso
    ? new Date(iso + "T00:00:00").toLocaleDateString("id-ID", {
        day: "numeric", month: "short", year: "numeric",
      })
    : "-";

export const hariIni = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
