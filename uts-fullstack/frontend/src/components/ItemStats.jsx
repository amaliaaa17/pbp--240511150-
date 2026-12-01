export default function ItemStats({ items }) {
  const totalItem = items.length;
  const totalNilai = items.reduce((sum, item) => sum + Number(item.harga || 0), 0);

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span>Total Produk</span>
        <strong>{totalItem} Item</strong>
      </div>
      <div className="stat-card">
        <span>Total Nilai Inventaris</span>
        <strong>Rp {totalNilai.toLocaleString("id-ID")}</strong>
      </div>
    </div>
  );
}