# TUGAS MANDIRI PEMROGRAMAN WEB
## Integrasi Array dan Function dalam JavaScript

### Identitas Siswa
- **Nama:** M. Huzair Wahyudi
- **Kelas:** XI RPL 2
- **NIS:** 4491

---

## A. Deskripsi Tugas

Tugas ini merupakan latihan praktik JavaScript yang mengintegrasikan Array dan Function untuk mengolah sekumpulan data.

Materi yang digunakan meliputi:
- Array
- Function Declaration
- Parameter dan Argumen
- Return
- Perulangan
- Percabangan

## B. Soal 1 — Sistem Pengelolaan Inventaris Laboratorium Komputer

**Nama file:** `01-inventaris-lab.js`

### Deskripsi
Program ini digunakan untuk mengelola daftar inventaris laboratorium komputer. Program dapat menampilkan, menambahkan, mencari, dan menghapus barang.

### Data Awal
1. Keyboard
2. Mouse
3. Monitor
4. Kabel HDMI

### Function yang Digunakan

1. **tampilkanBarang(daftarBarang)**

   Menampilkan seluruh barang beserta nomor urut dan jumlah barang. Jika Array kosong, program menampilkan pesan "Daftar barang kosong".

2. **tambahBarang(daftarBarang, namaBarang)**

   Menambahkan barang baru menggunakan `push()`. Program memeriksa nama kosong dan barang yang sudah terdaftar menggunakan `includes()`.

3. **cariBarang(daftarBarang, namaBarang)**

   Mencari posisi barang menggunakan `indexOf()` dan mengembalikan indeks melalui `return`.

4. **hapusBarang(daftarBarang, namaBarang)**

   Menghapus barang menggunakan `splice()` jika barang ditemukan. Fungsi mengembalikan `true` jika berhasil dan `false` jika gagal.

### Hasil Pengujian
- Webcam berhasil ditambahkan.
- Monitor ditemukan pada indeks 2.
- Mouse berhasil dihapus.
- Jumlah barang setelah perubahan adalah 4.
- Penambahan barang duplikat ditolak.
- Penambahan nama kosong ditolak.
- Pencarian Scanner menghasilkan indeks -1.
- Penghapusan Scanner gagal tanpa mengubah data.
- Array kosong menampilkan pesan yang sesuai.

---

## C. Soal 2 — Pengolahan Nilai Praktik Siswa

**Nama file:** `02-pengolahan-nilai.js`

### Deskripsi
Program ini digunakan untuk mengolah nilai praktik siswa, menghitung rata-rata nilai, serta menentukan jumlah siswa yang memenuhi batas ketuntasan.

### Data Awal
Nilai praktik:

`[80, 70, 90, 65, 75, 85]`

Batas ketuntasan: **75**

### Function yang Digunakan

1. **tampilkanNilai(nilai)**

   Menampilkan seluruh nilai praktik siswa menggunakan perulangan beserta nomor urut siswa.

2. **hitungRataRata(nilai)**

   Menghitung total nilai menggunakan perulangan, kemudian membaginya dengan jumlah elemen Array. Hasil dikembalikan menggunakan `return`. Fungsi juga menangani Array kosong.

3. **hitungJumlahTuntas(nilai, batas)**

   Menghitung jumlah siswa yang mendapatkan nilai lebih besar atau sama dengan batas ketuntasan menggunakan perulangan dan percabangan.

### Hasil Pengolahan Data Awal

- Jumlah siswa: 6
- Nilai rata-rata: 77,5
- Jumlah siswa tuntas: 4
- Jumlah siswa belum tuntas: 2

### Hasil Pengujian Data Kedua

Data pengujian:

`[60, 65, 70, 80, 90]`

Hasil:
- Jumlah siswa: 5
- Nilai rata-rata: 73
- Jumlah siswa tuntas: 2
- Jumlah siswa belum tuntas: 3

---



## D. Kesimpulan

Melalui tugas ini, penggunaan Array dan Function dalam JavaScript dapat membantu mengolah data dengan lebih terstruktur. Setiap fungsi memiliki tugas masing-masing sehingga program lebih mudah dipahami, dijalankan, dan diuji.

Program ini juga menerapkan parameter, return, perulangan, dan percabangan sesuai materi pembelajaran Pemrograman Web kelas XI RPL 2.
