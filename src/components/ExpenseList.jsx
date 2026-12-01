import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ items, onHapus, onToggle }) {
  if (items.length === 0) {
    return (
      <div className="kosong">
        <div className="big">🧾</div>
        <strong>Belum ada pengeluaran</strong>
        Catat yang pertama lewat form di atas.
      </div>
    );
  }

  return (
    <ul className="list">
      {items.map((item) => (
        <ExpenseItem key={item.id} item={item} onHapus={onHapus} onToggle={onToggle} />
      ))}
    </ul>
  );
}
