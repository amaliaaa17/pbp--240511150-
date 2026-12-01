export default function ItemList({ items, loading, onEdit, onDelete }) {
  if (loading) {
    return <p className="info-text">Memuat data dari server...</p>;
  }

  if (items.length === 0) {
    return <p className="info-text">Belum ada produk tersimpan di database.</p>;
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <div className="item-card" key={item._id}>
          <span className="badge">{item.kategori || "umum"}</span>
          <h3>{item.nama}</h3>
          <p className="price">Rp {Number(item.harga).toLocaleString("id-ID")}</p>
          <div className="card-actions">
            <button className="btn-edit" onClick={() => onEdit(item)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(item._id)}>
              Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}