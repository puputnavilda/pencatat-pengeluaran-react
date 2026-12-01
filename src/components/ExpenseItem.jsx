import { KAT, formatRupiah, formatTanggal } from "../utils";

export default function ExpenseItem({ item, onHapus, onToggle }) {
  const k = KAT[item.kategori];
  return (
    <li className={item.lunas ? "lunas" : ""} style={{ "--c": k.warna }}>
      <input
        type="checkbox"
        className="cek"
        checked={!!item.lunas}
        onChange={() => onToggle(item.id)}
        aria-label={`Tandai ${item.nama} lunas`}
      />
      <div className="ico">{k.ikon}</div>
      <div className="info">
        <span className="nm">{item.nama}</span>
        <span className="meta">
          <b>{item.kategori}</b> · {formatTanggal(item.id)}
        </span>
      </div>
      <span className="jml">{formatRupiah(item.jumlah)}</span>
      <button className="x" aria-label={`Hapus ${item.nama}`} onClick={() => onHapus(item.id)}>
        ×
      </button>
    </li>
  );
}
