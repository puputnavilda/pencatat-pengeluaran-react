import { useState } from "react";
import { KAT, NAMA_KAT } from "../utils";

export default function ExpenseForm({ onTambah }) {
  // State lokal: isi input form
  const [nama, setNama] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [pilih, setPilih] = useState(NAMA_KAT[0]);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const nilai = Number(jumlah);
    if (!nama.trim()) return setError("Isi nama pengeluaran dulu.");
    if (!(nilai > 0)) return setError("Jumlah harus lebih dari 0.");

    onTambah({ nama: nama.trim(), jumlah: nilai, kategori: pilih });
    setNama("");
    setJumlah("");
    setError("");
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2 className="full">Catat pengeluaran</h2>
      <input
        className="full"
        value={nama}
        placeholder="Beli apa hari ini?"
        onChange={(e) => { setNama(e.target.value); setError(""); }}
      />
      <input
        inputMode="numeric"
        value={jumlah ? Number(jumlah).toLocaleString("id-ID") : ""}
        placeholder="Jumlah (Rp)"
        onChange={(e) => { setJumlah(e.target.value.replace(/\D/g, "")); setError(""); }}
      />
      <select value={pilih} onChange={(e) => setPilih(e.target.value)}>
        {NAMA_KAT.map((k) => (
          <option key={k} value={k}>
            {KAT[k].ikon} {k}
          </option>
        ))}
      </select>
      <p className="err">{error}</p>
      <button className="btn" type="submit">Tambah pengeluaran</button>
    </form>
  );
}
