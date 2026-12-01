import { KATEGORI, rupiah } from "../utils";

export default function ExpenseStats({ items }) {
  const jumlahkan = (arr) => arr.reduce((t, i) => t + i.jumlah, 0);
  const total = jumlahkan(items);
  const lunas = jumlahkan(items.filter((i) => i.lunas));
  const rata = items.length ? Math.round(total / items.length) : 0;
  const perKategori = KATEGORI.map((k) => ({
    ...k,
    nilai: jumlahkan(items.filter((i) => i.kategori === k.nama)),
  })).filter((k) => k.nilai > 0);

  return (
    <section className="kartu stats">
      <div className="angka">
        <div><small>Total</small><strong>{rupiah(total)}</strong></div>
        <div><small>Rata-rata</small><strong>{rupiah(rata)}</strong></div>
        <div><small>Sudah lunas</small><strong className="hijau">{rupiah(lunas)}</strong></div>
        <div><small>Belum lunas</small><strong className="merah">{rupiah(total - lunas)}</strong></div>
      </div>

      <small>Proporsi per kategori ({items.length} transaksi)</small>
      <div className="bar">
        {perKategori.map((k) => (
          <span key={k.nama} title={k.nama} style={{ width: `${(k.nilai / total) * 100}%`, background: k.warna }} />
        ))}
      </div>
      <ul className="legenda">
        {perKategori.map((k) => (
          <li key={k.nama}>
            <i style={{ background: k.warna }} />
            {k.nama} {Math.round((k.nilai / total) * 100)}%
          </li>
        ))}
      </ul>
    </section>
  );
}
