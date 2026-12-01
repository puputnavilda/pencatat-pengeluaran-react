import { useState } from "react";
import { KATEGORI, hariIni } from "../utils";

export default function ExpenseForm({ onTambah }) {
  // State lokal: isi kolom form hanya dibutuhkan di sini
  const [nama, setNama] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [pilih, setPilih] = useState("");
  const [tgl, setTgl] = useState(hariIni());
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!nama.trim()) return setError("Nama pengeluaran wajib diisi.");
    if (!jumlah || Number(jumlah) <= 0) return setError("Jumlah harus lebih dari 0.");
    if (!pilih) return setError("Pilih kategori terlebih dahulu.");
    onTambah({ nama: nama.trim(), jumlah: Number(jumlah), kategori: pilih, tanggal: tgl || hariIni() });
    setNama(""); setJumlah(""); setPilih(""); setTgl(hariIni()); setError("");
  };

  return (
    <form className="kartu form" onSubmit={submit}>
      <h2>Tambah Pengeluaran</h2>
      <input
        placeholder="Nama pengeluaran (mis. Makan siang)"
        value={nama}
        onChange={(e) => { setNama(e.target.value); setError(""); }}
      />
      <input
        inputMode="numeric"
        placeholder="Jumlah (Rp)"
        value={jumlah ? Number(jumlah).toLocaleString("id-ID") : ""}
        onChange={(e) => { setJumlah(e.target.value.replace(/\D/g, "")); setError(""); }}
      />
      <div className="baris">
        <select value={pilih} onChange={(e) => { setPilih(e.target.value); setError(""); }}>
          <option value="">Pilih kategori</option>
          {KATEGORI.map((k) => (
            <option key={k.nama} value={k.nama}>{k.ikon} {k.nama}</option>
          ))}
        </select>
        <input type="date" value={tgl} onChange={(e) => setTgl(e.target.value)} />
      </div>
      {error && <p className="error">⚠ {error}</p>}
      <button type="submit" className="utama">+ Tambah</button>
    </form>
  );
}
