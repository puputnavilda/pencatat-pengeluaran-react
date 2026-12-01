import { infoKategori, rupiah, tanggal } from "../utils";

export default function ExpenseItem({ item, onHapus, onToggle }) {
  const k = infoKategori(item.kategori);
  return (
    <li className={item.lunas ? "item lunas" : "item"}>
      <input type="checkbox" checked={item.lunas} onChange={() => onToggle(item.id)} />
      <span className="ikon" style={{ background: k.warna + "33" }}>{k.ikon}</span>
      <div className="info">
        <span className="nama">{item.nama}</span>
        <small>{item.kategori} · {tanggal(item.tanggal)}</small>
      </div>
      <div className="kanan">
        <strong>{rupiah(item.jumlah)}</strong>
        <small className={item.lunas ? "hijau" : "merah"}>{item.lunas ? "Lunas" : "Belum lunas"}</small>
      </div>
      <button className="hapus" onClick={() => onHapus(item.id)} aria-label="Hapus">✕</button>
    </li>
  );
}
