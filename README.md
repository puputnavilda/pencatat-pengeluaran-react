# LKP 3B – Pencatat Pengeluaran (React)

Tema bebas: aplikasi pencatat pengeluaran harian.

## Cara menjalankan
```bash
npm install
npm run dev
```
Buka http://localhost:5173

## Fitur
- Tambah & hapus pengeluaran (nama, jumlah, kategori dengan ikon)
- Kartu ringkasan: total, rata-rata, dan grafik proporsi per kategori
- Filter kategori berbentuk chip
- Data tersimpan di localStorage (tetap ada setelah refresh)

## Struktur komponen
- `App` – state global (`items`, `filter`) + localStorage via `useEffect`
- `ExpenseForm` – state lokal input form
- `ExpenseStats` – kartu ringkasan + bar proporsi kategori
- `ExpenseList` – daftar / pesan kosong
- `ExpenseItem` – satu baris pengeluaran

## Commit
```bash
git add lpk-3b/
git commit -m "LKP 3B: Pencatat Pengeluaran React dengan komponen & hooks"
git push
```
