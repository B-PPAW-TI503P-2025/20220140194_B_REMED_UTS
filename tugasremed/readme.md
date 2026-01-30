1. melihat daftar Buku
![Melihat dafter Buku](./SS%20nya/MelihatDaftar.png)
2.  melihat detail buku
![Melihat detail Buku](./SS%20nya/DetailBuku.png)
3. tambah buku
![menambah dafter Buku](./SS%20nya/NambahBuku.png)
4. update Buku
![update Buku](./SS%20nya/update.png)
5. menghapus Buku
![menghapus buku](./SS%20nya/Delete.png)
6. langkah pertama daftar akun terlebih dahulu
![login](./SS%20nya/DaftarAkun.png)
7. daftar Buku di website
![daftar buku](./SS%20nya//DaftarBuku.png)
8. meminjam buku di website yang anda minati
![meminjam buku](./SS%20nya/meminjamBuku.png)
9. detail buku
![detail buku](./SS%20nya/DetailBukuWeb.png)
10. admin login
![admin login](./SS%20nya/AdminLogin.png)
11. hapus buku
![hapus buku](./SS%20nya/hapusBuku.png)
12. update buku
![update](./SS%20nya/mengubahbuku.png)
13. nambah buku
![menambah daftar buku](./SS%20nya/MenambahBuku.png)
14. live activiy
![live activity](./SS%20nya/LiveActivity.png)
15. live activity dan hasil tambah buku
![letak dan hasil tambah buku](./SS%20nya/LiveActivitydanhasilnambahbuku.png)




                        STRUKTUR DATABASE

1. Tabel Users (Pengguna)
Menyimpan data akun baik untuk Admin maupun Murid.

id: Integer (Primary Key, Auto Increment)

username: String (Unique, digunakan untuk login dan tampilan nama di Live Activity)

password: String (Hashed)

role: String (isinya antara 'admin' atau 'student')

2. Tabel Books (Buku)
Menyimpan koleksi buku di perpustakaan.

id: Integer (Primary Key, Auto Increment)

title: String (Judul buku)

author: String (Penulis buku)

stock: Integer (Jumlah buku yang tersedia)

3. Tabel BorrowLogs (Aktivitas Peminjaman)
Tabel ini adalah tabel relasi yang menghubungkan User dan Buku.

id: Integer (Primary Key, Auto Increment)

userId: Integer (Foreign Key merujuk ke Users.id)

bookId: Integer (Foreign Key merujuk ke Books.id)

latitude: Float (Koordinat lokasi peminjaman)

longitude: Float (Koordinat lokasi peminjaman)

createdAt: Datetime (Waktu otomatis saat transaksi terjadi)

Visualisasi Relasi (ERD)
Relasi User ke Log: One-to-Many. Satu user (seperti Budi) bisa meminjam banyak buku (punya banyak baris di tabel Log).

Relasi Buku ke Log: One-to-Many. Satu judul buku bisa dipinjam oleh banyak murid berbeda.

Relasi Log ke User/Buku: BelongsTo. Inilah yang memungkinkan kodingan kita memanggil log.User.username untuk menampilkan nama "Budi" di layar Admin.
