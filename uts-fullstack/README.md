# Manajemen Inventaris Produk — Proyek Web Full-Stack (UTS PBP)

Aplikasi web full-stack untuk mengelola data inventaris produk (Tambah, Lihat, Edit, dan Hapus) yang dibangun menggunakan **React (Vite)** pada sisi Front-End serta **Express.js** dan **MongoDB Atlas** pada sisi Back-End.

## Identitas Mahasiswa
- **Nama:** Salwa Della Amalia
- **NIM:** 240511150
- **Kelas:** 24K2A (TI24KA)
- **Mata Kuliah:** Pemrograman Berbasis Platform (Pertemuan 8 — UTS)
- **Program Studi:** S1 Teknik Informatika, Universitas Muhammadiyah Cirebon

---

## Teknologi yang Digunakan
- **Front-End:** React, Vite, CSS3 (Responsive Grid & Flexbox), Fetch API
- **Back-End:** Node.js, Express.js, Mongoose, CORS, Dotenv
- **Database:** MongoDB Atlas (Cloud NoSQL)

---

## Struktur Proyek
```text
uts-fullstack/
├── backend/                # REST API Express + MongoDB
│   ├── models/
│   │   └── Item.js         # Schema & Model Mongoose
│   ├── routes/
│   │   └── items.js        # Routing endpoint CRUD /api/items
│   ├── .env                # Konfigurasi MONGODB_URI & PORT (tidak di-commit)
│   ├── .gitignore
│   ├── package.json
│   └── server.js           # Entry point server Express
├── frontend/               # Aplikasi Front-End React
│   ├── src/
│   │   ├── components/
│   │   │   ├── ItemForm.jsx    # Komponen form tambah & edit produk
│   │   │   ├── ItemList.jsx    # Komponen daftar kartu produk
│   │   │   └── ItemStats.jsx   # Komponen ringkasan total produk & nilai inventaris
│   │   ├── App.jsx         # Komponen utama & integrasi Fetch API
│   │   └── App.css         # Styling responsif (mobile & desktop)
│   └── package.json
└── README.md