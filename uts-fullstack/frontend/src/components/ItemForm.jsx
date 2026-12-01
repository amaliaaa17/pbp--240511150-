import { useState, useEffect } from "react";

export default function ItemForm({ onSubmit, editingItem, onCancelEdit }) {
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("Elektronik");

  useEffect(() => {
    if (editingItem) {
      setNama(editingItem.nama);
      setHarga(editingItem.harga);
      setKategori(editingItem.kategori || "Elektronik");
    } else {
      setNama("");
      setHarga("");
      setKategori("Elektronik");
    }
  }, [editingItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim() || harga === "") return;

    onSubmit({
      nama: nama.trim(),
      harga: Number(harga),
      kategori,
    });

    if (!editingItem) {
      setNama("");
      setHarga("");
      setKategori("Elektronik");
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>{editingItem ? "Edit Produk" : "Tambah Produk Baru"}</h2>
      <div className="form-grid">
        <input
          type="text"
          placeholder="Nama produk (mis. Laptop)"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Harga (Rp)"
          min="0"
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          required
        />
        <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
          <option value="Elektronik">Elektronik</option>
          <option value="Aksesoris">Aksesoris</option>
          <option value="Alat Tulis">Alat Tulis</option>
          <option value="Umum">Umum</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingItem ? "Simpan Perubahan" : "Tambah Produk"}
        </button>
        {editingItem && (
          <button type="button" className="btn-secondary" onClick={onCancelEdit}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}