import { KAT, NAMA_KAT, formatRupiah } from "../utils";

export default function ExpenseStats({ items }) {
  const total = items.reduce((sum, i) => sum + i.jumlah, 0);
  const lunas = items.filter((i) => i.lunas).length;
  const per = NAMA_KAT.map((k) => ({
    k,
    v: items.filter((i) => i.kategori === k).reduce((s, i) => s + i.jumlah, 0),
  })).filter((x) => x.v > 0);

  return (
    <div className="hero">
      <div className="top">
        <span>Total pengeluaran</span>
        <span className="pill">{items.length} transaksi · {lunas} lunas</span>
      </div>
      <div className="total">{formatRupiah(total)}</div>
      <div className="sub">
        {items.length
          ? `Rata-rata ${formatRupiah(total / items.length)} per transaksi`
          : "Belum ada data. Mulai catat di bawah."}
      </div>
      <div className="bar">
        {per.map((x) => (
          <span key={x.k} style={{ width: `${(x.v / total) * 100}%`, background: KAT[x.k].warna }} />
        ))}
      </div>
      <div className="legend">
        {per.map((x) => (
          <span key={x.k} style={{ "--c": KAT[x.k].warna }}>
            <i />
            {x.k} {Math.round((x.v / total) * 100)}%
          </span>
        ))}
      </div>
    </div>
  );
}
