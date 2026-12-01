import { useState, useEffect } from "react";
import ExpenseStats from "./components/ExpenseStats";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { KAT, NAMA_KAT } from "./utils";
import "./App.css";

const KUNCI = "pengeluaran";

export default function App() {
  // State global: daftar pengeluaran (dimuat dari localStorage saat pertama render)
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KUNCI)) || [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("Semua");

  // Simpan ke localStorage setiap kali items berubah
  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(items));
  }, [items]);

  const tambah = (data) => setItems([{ id: Date.now(), ...data }, ...items]);
  const hapus = (id) => setItems(items.filter((i) => i.id !== id));
  const toggle = (id) =>
    setItems(items.map((i) => (i.id === id ? { ...i, lunas: !i.lunas } : i)));

  const tampil =
    filter === "Semua" ? items : items.filter((i) => i.kategori === filter);

  return (
    <div className="app">
      <ExpenseStats items={items} />
      <ExpenseForm onTambah={tambah} />

      <div className="card">
        <h2>Riwayat</h2>
        <div className="chips">
          {["Semua", ...NAMA_KAT].map((k) => (
            <button
              key={k}
              className={"chip" + (filter === k ? " on" : "")}
              onClick={() => setFilter(k)}
            >
              {KAT[k] ? KAT[k].ikon + " " : ""}
              {k}
            </button>
          ))}
        </div>
        <ExpenseList items={tampil} onHapus={hapus} onToggle={toggle} />
      </div>
    </div>
  );
}
