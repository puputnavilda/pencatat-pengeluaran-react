import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ items, onHapus, onToggle }) {
  if (items.length === 0) {
    return <p className="kosong">Belum ada pengeluaran yang sesuai.</p>;
  }
  return (
    <ul className="list">
      {items.map((item) => (
        <ExpenseItem key={item.id} item={item} onHapus={onHapus} onToggle={onToggle} />
      ))}
    </ul>
  );
}
