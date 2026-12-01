import { useState, useEffect } from "react";
import ItemForm from "./components/ItemForm";
import ItemStats from "./components/ItemStats";
import ItemList from "./components/ItemList";
import "./App.css";

const API_URL = "http://localhost:3000/api/items";

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingItem, setEditingItem] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API_URL);
      const result = await res.json();
      if (result.sukses) {
        setItems(result.data);
      } else {
        setError(result.pesan || "Gagal mengambil data");
      }
    } catch (err) {
      setError("Tidak dapat terhubung ke server back-end.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSave = async (payload) => {
    try {
      setError(null);
      const url = editingItem ? `${API_URL}/${editingItem._id}` : API_URL;
      const method = editingItem ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!result.sukses) {
        setError(result.pesan || "Gagal menyimpan data");
        return;
      }

      setEditingItem(null);
      fetchItems();
    } catch (err) {
      setError("Terjadi kesalahan saat menyimpan data.");
    }
  };

  const handleDelete = async (id) => {
    try {
      setError(null);
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const result = await res.json();
      if (result.sukses) {
        fetchItems();
      } else {
        setError(result.pesan || "Gagal menghapus data");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat menghapus data.");
    }
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1>Manajemen Inventaris Produk</h1>
        <p>UTS Pemrograman Berbasis Platform — Full-Stack React + Express + MongoDB</p>
      </header>

      {error && <div className="alert-error">{error}</div>}

      <ItemForm
        onSubmit={handleSave}
        editingItem={editingItem}
        onCancelEdit={() => setEditingItem(null)}
      />

      <ItemStats items={items} />

      <ItemList
        items={items}
        loading={loading}
        onEdit={(item) => setEditingItem(item)}
        onDelete={handleDelete}
      />
    </div>
  );
}