# LKP 4A - RESTful API Sederhana dengan Express.js

**Nama:** Salwa Della Amalia  
**NIM:** 240511150  
**Kelas:** TI24KA (24K2A)  
**Mata Kuliah:** Pemrograman Berbasis Platform (Pertemuan 6)

## Cara Menjalankan Aplikasi
1. Masuk ke direktori `lpk-4a`
2. Jalankan `npm install`
3. Jalankan server development dengan perintah `npm run dev`
4. Server berjalan pada `http://localhost:3000`

## Dokumentasi Endpoint API

| Method | Endpoint | Deskripsi | Request Body (JSON) | Response Sukses |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/items` | Mengambil semua data item | - | `200 OK` (Array of items) |
| `GET` | `/api/items/:id` | Mengambil detail 1 item berdasarkan ID | - | `200 OK` (Object item) |
| `POST` | `/api/items` | Menambahkan item baru | `{"nama": "Keyboard", "harga": 300000}` | `201 Created` (Object item baru) |
| `PUT` | `/api/items/:id` | Memperbarui data item berdasarkan ID | `{"harga": 7500000}` | `200 OK` (Object item terupdate) |
| `DELETE` | `/api/items/:id` | Menghapus item berdasarkan ID | - | `200 OK` (Pesan konfirmasi) |