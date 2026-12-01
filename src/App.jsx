import { useState, useEffect } from "react";
import ExpenseStats from "./components/ExpenseStats";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { KATEGORI } from "./utils";
import "./App.css";

const KUNCI = "pengeluaran-v2";

export default function App() {
  // State global: data pengeluaran (dibaca dari localStorage saat pertama render)
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KUNCI)) || [];
    } catch {
      return [];
    }
  });
  // State global: filter dan pencarian
  const [filter, setFilter] = useState("Semua");
  const [status, setStatus] = useState("semua");
  const [cari, setCari] = useState("");

  // Simpan ke localStorage setiap items berubah
  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(items));
  }, [items]);

  const tambah = (baru) => setItems([{ id: Date.now(), lunas: false, ...baru }, ...items]);
  const hapus = (id) => setItems(items.filter((i) => i.id !== id));
  const toggle = (id) =>
    setItems(items.map((i) => (i.id === id ? { ...i, lunas: !i.lunas } : i)));
  const hapusLunas = () => setItems(items.filter((i) => !i.lunas));

  const tampil = items.filter(
    (i) =>
      (filter === "Semua" || i.kategori === filter) &&
      (status === "semua" || (status === "lunas") === i.lunas) &&
      i.nama.toLowerCase().includes(cari.toLowerCase())
  );
  const adaLunas = items.some((i) => i.lunas);

  return (
    <div className="app">
      <h1>💰 Pencatat Pengeluaran</h1>
      <ExpenseStats items={items} />
      <ExpenseForm onTambah={tambah} />

      <section className="kartu">
        <h2>Riwayat Pengeluaran</h2>
        <p className="petunjuk">
          Centang kotak jika pengeluaran sudah dibayar (lunas). Belum dicentang berarti belum dibayar.
        </p>

        <input
          className="cari"
          placeholder="🔍 Cari nama pengeluaran..."
          value={cari}
          onChange={(e) => setCari(e.target.value)}
        />

        <div className="chips">
          {["Semua", ...KATEGORI.map((k) => k.nama)].map((k) => (
            <button key={k} className={filter === k ? "chip aktif" : "chip"} onClick={() => setFilter(k)}>
              {k}
            </button>
          ))}
        </div>

        <div className="chips">
          {[["semua", "Semua status"], ["belum", "Belum lunas"], ["lunas", "Lunas"]].map(([v, l]) => (
            <button key={v} className={status === v ? "chip aktif" : "chip"} onClick={() => setStatus(v)}>
              {l}
            </button>
          ))}
        </div>

        <ExpenseList items={tampil} onHapus={hapus} onToggle={toggle} />

        {adaLunas && (
          <button className="bersihkan" onClick={hapusLunas}>
            Hapus semua yang sudah lunas
          </button>
        )}
      </section>
    </div>
  );
}
