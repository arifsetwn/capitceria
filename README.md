# Capit Ceria

[Panduan deploy Dokploy](DOKPLOY.md)
Game mesin capit Arcade untuk browser TV dan HP. Jalankan dengan Node.js 22 dari folder proyek.

```sh
npm ci
npm run dev
```

Buka alamat jaringan yang ditampilkan terminal pada TV. Sambungkan HP ke Wi-Fi yang sama dan pindai QR atau ketik alamat /hp lalu masukkan kode enam digit. Jika komputer punya beberapa alamat jaringan, buka alamat IP LAN yang bisa dijangkau HP pada TV. Variabel PUBLIC_URL dapat dipakai untuk menentukan alamat dasar secara manual tanpa garis miring penutup. Port bawaan 5198.

Tekan Mulai di HP. Geser joystick ke arah boneka hingga cincin utuh, lalu tekan CAPIT. Latihan bebas waktu bisa dilewati. Setelah itu kumpulkan tiga jenis boneka dalam enam kesempatan. Pilih Lanjut untuk memulai giliran berikutnya.

Musik piano mainan dan efek suara aktif secara default. Jika TV memblokir autoplay, musik dimulai di HP saat menekan Mulai. Interaksi di TV dapat memindahkan musik kembali ke TV. Atur suara melalui TV atau Jeda di HP.

Cincin oranye menandakan cengkeraman lemah. Geser ke tengah sampai cincin hijau agar boneka tidak lepas saat ditarik. Saat boneka terangkat dengan cincin oranye, tunggu aba-aba TEKAN! lalu ketuk KENCANGKAN dalam satu detik. Jangan menahan tombol CAPIT. Latihan bisa diulang. Escape membuka konfirmasi keluar.

![Arena permainan](docs/arena.png)

![Aba-aba TV](docs/arcade.png)
![Penyelamatan di HP](docs/kencangkan.png)

## Pengujian

Jalankan `npm test` untuk logika sasaran dan rel. Dengan server aktif di port bawaan dan Google Chrome terpasang, jalankan `npm run test:browser` untuk simulasi TV dan HP.

Fase 5 belum diterapkan. Menutup tab HP mengakhiri ruang. Pengujian TV fisik, jarak pandang, latensi, dan ketahanan sesi masih diperlukan.

## Arcade · 15 detik per giliran

Putar HP ke lanskap setelah tersambung. Jika rotasi otomatis terkunci, aktifkan rotasi di perangkat. Kembali ke potret saat membidik akan menjeda permainan.

- Setelah tiga giliran berturut-turut tanpa boneka, Super Capit aktif sekali pada giliran berikutnya. Bidik tepat untuk mengangkat hingga dua benda.
- Bidik saat boneka nakal tidur. Tanda seru muncul sebelum ia melompat.
- Coba Mystery Box untuk mendapatkan boneka kejutan. Tebak isinya dari dua pilihan di TV. Duplikat bisa muncul. Sandal masuk album tanpa menambah progres. Temukan boneka yang memakai pasangannya untuk meraih lencana Sandal Cinderella.
- Tekan **Album Koleksi** di HP untuk melihat delapan koleksi di TV. Data tersimpan di browser TV pada alamat yang sama. Menghapus data situs juga menghapus album.

![Controller lanskap](docs/controller.png)
![Album di TV](docs/album.png)

## TV dengan RAM 2 GB

Gunakan tombol kualitas di sebelah pengaturan suara pada lobi atau saat jeda. Pilihan disimpan di browser TV.

- **Auto** memilih Ringan untuk browser TV yang dikenali atau perangkat yang melaporkan RAM maksimal 2 GB. Jika rata-rata render saat bermain di bawah 29 fps selama 3 detik, Auto beralih ke Ringan hingga halaman dimuat ulang.
- **Ringan** memakai kanvas 1280 × 720 dan membatasi animasi permainan hingga 30 fps. Pilih ini bila TV tidak terdeteksi.
- **Penuh** memakai 1600 × 900 dan mengikuti laju penyegaran layar.

Lobi dibatasi hingga 20 fps. Layar statis seperti jeda dan album berhenti menggambar sampai ada perubahan. Semua mode menggunakan kembali gambar boneka diam. Cincin, gerakan, ekspresi, dan aturan hadiah tetap aktif.

Jalankan `npm run perf` saat server aktif untuk mengukur laju gambar dan waktu tugas browser di Chrome pada CPU yang diperlambat 4×. Simulasi mengatur nilai deviceMemory ke 2 untuk menguji pemilihan mode. Simulasi tidak membatasi RAM fisik. Periksa juga pada TV target.


Jalankan `node tests/rescue.js` untuk memeriksa respons ketukan dan jeda. Untuk evaluasi tingkat kesulitan, browser TV menyimpan 20 sesi Arcade lengkap terbaru di localStorage dengan kunci `capit.arcade.sessions`. Catatan hanya berisi jumlah boneka, hasil penyelamatan, status Super Capit, jumlah jenis, dan lencana. Latihan tidak dihitung.
