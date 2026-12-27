# PRD · Capit Ceria

Draf 0.2 · Nama kerja · Game keluarga berbasis web untuk TV dan HP

## Pengalaman yang dituju

Seekor bebek kuning terselip di baris belakang. Anak yang memegang HP menggeser joystick sampai bayangan capit melingkari bebek. Kakaknya berteriak, “Maju sedikit!” Begitu tombol **CAPIT** ditekan, tiga jari capit turun. Bebek terangkat, kakinya bergoyang sepanjang perjalanan ke corong. Saat bebek jatuh ke kotak hadiah, wajahnya muncul di rak koleksi keluarga.

**Janji produk** — Pemain bisa mengarahkan capit sambil terus melihat TV. Penonton bisa ikut membaca posisi, memberi petunjuk, dan memahami kenapa boneka berhasil atau gagal terangkat.

Seperti Mancing Mania dan Bebek Mabur, pemain memindai QR di TV lalu bermain lewat HP. Untuk mesin capit, kontrol sentuh memberi pemain kesempatan mengoreksi posisi sedikit demi sedikit tanpa kalibrasi sensor.

## Lingkup versi pertama

| Aspek | Usulan awal |
| --- | --- |
| Pemain | Satu HP aktif. Bisa dimainkan sendiri atau dioper antaranggota keluarga |
| Tujuan | Kumpulkan minimal 3 jenis boneka berbeda dalam 6 kesempatan |
| Durasi | Sekitar 1–2 menit bermain aktif, di luar waktu mengoper HP |
| Arena | Satu mesin, satu capit, 24 boneka dari 6 jenis, satu sandal, satu Mystery Box, satu corong hadiah |
| Tampilan | Ilustrasi chibi 2D berlapis dengan kesan kedalaman 2,5D |
| Akses | Browser TV atau laptop dan browser HP, tanpa instalasi atau akun |
| Koleksi | Rak hadiah selama sesi. Hasil akhir menampilkan semua tangkapan termasuk duplikat |

Versi pertama tidak mencakup duel dua HP, toko, koin berbayar, hadiah fisik, atau simulasi fisika tumpukan boneka. Prioritas prototipe adalah membuktikan bahwa pemain dapat membedakan posisi depan dan belakang dari sofa.

## Peta pengembangan

Setiap fase melanjutkan hasil fase sebelumnya. Fase 1–4 sudah diimplementasikan dan menunggu validasi perangkat fisik serta uji keluarga. Fase 5 masih direncanakan. MVP siap dirilis setelah fase 5 lulus uji.

| Fase | Hasil yang bisa dicoba | Pertanyaan utama |
| --- | --- | --- |
| 1 | TV dan HP terhubung | Apakah pemain bisa langsung menggerakkan capit dari sofa? |
| 2 | Satu percobaan lengkap | Apakah pemain bisa membidik boneka di ketiga baris dengan tepat? |
| 3 | Satu sesi keluarga | Apakah pemain memahami misi, giliran, dan hasilnya? |
| 4 | Mesin chibi lengkap | Apakah pemain dan penonton bisa mengikuti aksi dari jauh? |
| 5 | Versi siap rilis | Apakah game stabil di TV RAM 2 GB dan saat koneksi terganggu? |

## Fase 1 · Hubungkan TV dan HP

**Hasil demo** — Pindai QR, gerakkan capit di arena kosong, lalu tekan **CAPIT** untuk mengunci posisi sebentar. Gunakan penanda sederhana untuk menguji respons sebelum membuat animasi.

Tampilkan QR, alamat pendek, dan kode enam digit di TV. Setelah HP terhubung, sembunyikan panel koneksi. Batasi satu HP aktif dan tolak HP kedua tanpa mengganggu pemain. Bangun kontrol gerak dan tombol utama lebih dulu. Menu jeda dan alur antargiliran masuk fase 3, pengaturan suara masuk fase 4.

### Rancangan controller HP

Controller menggunakan lanskap. Saat HP tegak, tampilkan petunjuk memutar HP dan jeda otomatis ketika membidik.

- **Jempol kiri** mengendalikan joystick di area kiri yang luas. Titik awal mengikuti sentuhan. Gerakan kecil untuk koreksi halus, gerakan penuh untuk melintasi arena dalam sekitar 3 detik. Lepas jari untuk berhenti.
- **Jempol kanan** menekan tombol bulat **CAPIT** berdiameter minimal 112 CSS px. Dukung dua sentuhan bersamaan agar pemain bisa menekan saat bergerak.
- Tampilkan status koneksi dan **Jeda** di tepi atas, jauh dari area jempol. Saat jeda, sediakan **Lanjut**, pengaturan suara TV, dan **Akhiri sesi** dengan konfirmasi.
- Cegah gulir dan zoom pada area permainan. Hentikan input saat sentuhan dibatalkan, tab disembunyikan, atau layar diputar. Getaran singkat bersifat opsional bila didukung.
- HP tidak perlu menampilkan salinan arena. Pemain harus bisa mengenali kedua kontrol utama tanpa sering mengalihkan pandangan dari TV.

TV menjadi acuan posisi, waktu, dan hasil. Setiap percobaan memiliki nomor unik dalam sesi. Jika pembaruan joystick berhenti lebih dari 250 ms, kembalikan input ke netral untuk mencegah capit bergerak sendiri.

### Syarat lulus

- [ ] Pemain bisa menyambungkan HP melalui QR maupun kode manual tanpa remote TV.
- [ ] Joystick berfungsi dalam lanskap dan berhenti saat diputar tegak. Tombol capit tetap merespons saat joystick ditahan.
- [ ] Capit berhenti ketika jari dilepas, layar diputar, atau pembaruan input terhenti. HP kedua tidak bisa mengambil alih.

## Fase 2 · Uji bidikan dan jepitan

**Hasil demo** — Pemain dapat mencoba satu jepitan berulang kali pada mesin berisi 24 boneka dari satu jenis. Pulihkan susunan setelah setiap percobaan untuk membandingkan hasil. Gunakan kamera, ukuran arena, dan margin aman fase 4 sejak prototipe ini.

### Mengarahkan capit

- Kamera tetap, sedikit menunduk ke lantai mesin. Boneka menempati tiga baris berselang-seling, masing-masing delapan posisi. Semua wajah dan pusat sasaran harus terlihat. Corong berada di luar area bidik, di kiri depan.
- Joystick kiri dan kanan menggerakkan capit sepanjang rel. Dorong ke atas untuk menjauh ke baris belakang, tarik ke bawah untuk mendekat. Gerakan diagonal diperbolehkan.
- Cincin di lantai menunjukkan titik jatuh capit. Busur depan cincin selalu terlihat di atas boneka. Garis putus-putus vertikal menghubungkan pusat capit dan cincin. Saat sasaran tepat, cincin berubah menjadi utuh dan dua tanda kecil muncul di sisi boneka.
- Pemain punya 15 detik sejak **Lanjut** atau awal kesempatan pertama. Saat waktu habis, capit turun otomatis di posisi terakhir. Tiga detik terakhir ditandai angka besar dan bunyi pendek.
- Tombol **CAPIT** mengunci posisi dan memakai satu kesempatan. Jika tombol dan batas waktu terjadi bersamaan, proses hanya satu kali. Pemain tidak bisa mengubah arah selama capit turun, menjepit, naik, dan kembali.

### Menentukan hasil

Gunakan jarak pada bidang lantai sebelum proyeksi ke layar agar baris belakang sama adilnya dengan baris depan. Pilih boneka terdekat dari titik jatuh. R adalah radius sasaran boneka, dengan nilai awal 0,32 satuan lantai. Semua jenis memakai radius yang sama.

| Jarak ke pusat | Hasil yang terlihat | Pesan TV |
| --- | --- | --- |
| Hingga R | Capit mengangkat boneka. Cengkeraman lemah dapat terlepas sebelum sampai ke corong | “Dapat Bebek!” |
| Lebih dari R hingga 0,60 satuan | Boneka terangkat sedikit lalu terlepas ke tempat semula | “Hampir! Geser sedikit ke tengah.” |
| Lebih dari 0,60 satuan atau area kosong tanpa sasaran dekat | Capit menutup kosong | “Arahkan cincin ke boneka.” |

Indikator tepat dan hasil tangkapan memakai perhitungan yang sama. Dalam sesi biasa, bidikan hingga 0,08 satuan dari pusat aman. Di atas 0,08 hingga 0,32, tunggu 0,6 detik lalu ketuk KENCANGKAN dalam satu detik setelah TEKAN! muncul. Ketukan terlalu cepat atau terlambat membuat boneka jatuh. Super Capit, sandal dan kotak tidak perlu diselamatkan. Jika dua boneka sama dekat, gunakan urutan posisi tetap. Durasi dari penekanan hingga hasil maksimal 6,2 detik di luar jeda. Setelah hadiah masuk corong, posisinya menjadi kosong hingga sesi selesai.

### Syarat lulus

- [ ] Uji seluruh posisi dan batas jarak sesuai baris Keadilan pada tabel penerimaan. Tekanan bersamaan dengan habisnya waktu hanya memicu satu jepitan.
- [ ] Lakukan uji Membaca kedalaman di TV fisik setelah satu percobaan latihan bebas waktu. Bila pemain sering salah baris, perbaiki sudut kamera dan penanda lantai sebelum melanjutkan.

## Fase 3 · Bangun sesi bermain keluarga

**Hasil demo** — Satu keluarga bisa menyelesaikan latihan, bergantian memainkan enam kesempatan, melihat koleksi, lalu bermain lagi tanpa memindai QR ulang. Gunakan enam siluet berbeda sampai ilustrasi final tersedia. Aktifkan jeda, lanjut, dan konfirmasi akhir sesi.

### Alur dari sofa

| Tahap | TV | HP |
| --- | --- | --- |
| Sambungkan | Mesin hidup dengan demo singkat di kiri, QR dan kode ruang di kanan | Pindai QR atau buka alamat pendek dan ketik kode |
| Siap | Tampilkan “HP tersambung” dan misi “Ambil 3 jenis boneka dalam 6 kali capit” | Ketuk **Mulai** |
| Coba kontrol | Sorot satu boneka dan peragakan gerakan cincin sasaran | Geser joystick, lalu tekan **CAPIT**. Bisa pilih **Lewati latihan** |
| Bidik | Tampilkan seluruh arena, sisa kesempatan, rak, dan waktu | Gerakkan joystick dan tekan **CAPIT** |
| Angkat | Ikuti capit hingga hadiah masuk atau jatuh. Tampilkan hasil singkat | Kunci kontrol gerak dan beri umpan balik saat hasil keluar |
| Ganti tangan | Tampilkan “Giliran berikutnya” beserta progres | Oper HP bila perlu, lalu ketuk **Lanjut** |
| Hasil | Perlihatkan semua boneka, jumlah jenis unik, dan status misi | Pilih **Main lagi** atau **Akhiri sesi** |

Latihan hanya muncul sebelum permainan pertama dalam satu koneksi. Latihan bisa diulang, bebas waktu, tanpa mengurangi kesempatan. Arena diatur ulang setelah latihan. **Main lagi** mempertahankan koneksi dan mengacak ulang susunan. **Akhiri sesi** membatalkan kode lama dan menampilkan QR baru.

### Rak dan akhir permainan

Setiap jenis muncul empat kali saat mulai. Jenis baru mengisi satu slot misi hingga tiga slot penuh. Duplikat tetap menjadi hadiah dan menambah jumlah tangkapan. Contohnya, dua bebek dan satu kucing menghasilkan 3 hadiah dan progres 2/3 jenis. Setelah misi terpenuhi, pemain tetap dapat menyelesaikan keenam kesempatan untuk mengejar 6/6 jenis. Hasil akhir muncul langsung setelah percobaan keenam.

### Syarat lulus

- [ ] Latihan tidak mengurangi kesempatan. Waktu tidak berjalan saat jeda atau ketika HP dioper.
- [ ] Uji Akhir sesi lulus, termasuk saat misi tercapai sebelum giliran keenam.
- [ ] **Main lagi** mengosongkan rak dan mengacak arena. **Akhiri sesi** menonaktifkan kode lama.

## Fase 4 · Sempurnakan mesin chibi dan tampilan TV

**Hasil demo** — Keluarga dapat bermain dari sofa dengan ilustrasi, animasi, suara, dan navigasi remote lengkap. Uji juga dengan suara dimatikan.

### Desain TV untuk jarak 2–4 meter

**Mesin memenuhi layar.** Bingkai layar berfungsi sebagai badan kabinet. Rel menempel di bagian atas dan lantai hadiah memenuhi bagian bawah. Hindari menggambar seluruh mesin berdiri kecil di tengah ruangan. Setelah tersambung, hilangkan QR dan petunjuk koneksi dari arena.

~~~text
╭──────────────────────────────────────────────────────────╮
│  Sisa 4 kali             12 dtk          [🐥][🐱][·] 2/3 │
│  ═══════════════════════╤══════════════════════════════  │
│                         │                                │
│                        ╱┴╲                               │
│                         ┊                                │
│          🐰        🐼    ┊      🐸        🐥              │
│              🐱        (🐻)        🐰        🐼          │
│  ╭──────╮                                                │
│  │HADIAH│ 🐸        🐻          🐥        🐱              │
╰──┴──────┴────────────────────────────────────────────────╯
~~~

Sketsa menunjukkan hierarki dan posisi relatif. Emoji hanya penanda ilustrasi.

- Desain acuan 1920 × 1080, tetap terbaca pada 1280 × 720. Sisakan margin aman 5% di setiap sisi untuk teks, QR, dan kontrol. Pada layar lebih lebar atau sempit, pertahankan proporsi arena dan isi ruang tambahan dengan bingkai.
- Alokasikan sekitar 12% tinggi layar untuk informasi permainan. Gunakan angka utama minimal 64 px dan petunjuk minimal 42 px pada acuan 1080p. Gunakan huruf bulat tebal dan bidang solid berkontras tinggi.
- QR minimal 320 px pada 1080p dengan ruang putih di sekelilingnya. Sertakan alamat pendek dan kode enam digit. Uji pindai dari sofa sebelum menetapkan ukuran akhir.
- Saat membidik, jangan tampilkan panel di tengah, gerakan kamera, atau partikel yang menutupi sasaran. Tampilkan pesan hasil setelah gerakan selesai. Jangan mengandalkan warna atau suara saja.
- Semua aksi setelah TV membuka halaman dapat diselesaikan lewat HP. Remote TV cukup untuk navigasi dasar, suara, kualitas grafis, dan kembali ke lobi dengan konfirmasi saat sesi aktif.

### Identitas visual dan suara

Kabinet berwarna merah stroberi dengan trim krem, lantai biru telur asin, dan rel biru tua. Capit tiga jari berujung karet kuning harus tetap mudah dikenali di atas boneka terang maupun gelap.

Enam boneka orisinal memiliki kepala besar, tubuh mungil, jahitan kain, dan siluet khas. Bebek berparuh lebar dan kucing berkumis ditemani kelinci bertelinga panjang, panda bermata gelap, katak bermata menonjol, dan beruang bertelinga bulat. Bedakan siluet bahkan saat warna dihilangkan.

Saat diam, satu boneka sesekali berkedip. Saat terjepit, tubuhnya sedikit mengempis dan kaki berayun. Bunyi motor mengikuti gerakan rel, klik menandai jepitan, dan bel berbunyi saat hadiah masuk. Jika browser TV memblokir audio, permainan tetap berjalan dengan isyarat visual lengkap.

### Syarat lulus

- [ ] Uji Keterbacaan lulus. Pada 720p dan 1080p, QR, informasi permainan, dan sasaran terluar terlihat utuh.
- [ ] Ketiga hasil jepitan dapat dibedakan tanpa suara. Animasi tidak menutupi cincin atau mengubah titik bidik.
- [ ] Ulangi uji Membaca kedalaman dengan ilustrasi final. Periksa navigasi remote dan konfirmasi keluar.

## Fase 5 · Uji ketahanan dan siapkan rilis

**Hasil demo** — Jalankan sesi berulang pada TV fisik RAM 2 GB, putuskan koneksi HP saat bermain, lalu sambungkan kembali. Verifikasi bahwa gerakan, waktu, dan hadiah tetap konsisten.

### Pemulihan koneksi

| Kondisi | Perilaku yang diperlukan |
| --- | --- |
| HP kedua memindai QR | Tampilkan “Mesin sedang dipakai” tanpa mengganggu pemain aktif |
| HP terputus saat membidik | Hentikan gerakan, bekukan waktu, tampilkan hitung mundur pemulihan 60 detik di TV |
| HP terputus setelah posisi terkunci | Selesaikan percobaan sekali, simpan hasil, lalu tunggu koneksi sebelum melanjutkan |
| Tab HP yang sama tersambung kembali | Pulihkan posisi, waktu, kesempatan, dan rak. Tunggu **Lanjut** |
| Pemulihan habis atau TV menutup sesi | Akhiri ruang, tolak input lama, tampilkan QR baru saat TV kembali ke lobi |
| Perintah terlambat atau ganda | Abaikan input dari kesempatan sebelumnya dan duplikasi perintah capit |

**Target awal untuk TV RAM 2 GB** — Mode ringan otomatis memakai latar statis, sprite terkompresi, bayangan sederhana, dan resolusi render maksimal 720p. Pertahankan cincin, garis pandu, ekspresi tangkapan, dan keterbacaan teks. Sediakan pilihan Auto, Ringan, dan Penuh. Ukur di TV fisik dengan browser bawaan.

### Kriteria penerimaan MVP

Gunakan tabel ini sejak fase terkait dan ulangi seluruh pengujian pada versi calon rilis.

| Uji | Target lulus |
| --- | --- |
| Mulai dari lobi | Sedikitnya 4 dari 5 keluarga baru berhasil menghubungkan HP dan mulai latihan dalam 30 detik tanpa bantuan fasilitator |
| Keterbacaan | Dari 3 meter, minimal 4 dari 5 pemain dapat menyebut sisa kesempatan, waktu, dan progres dengan benar pada TV 32 inci 720p |
| Membaca kedalaman | Setelah latihan, minimal 4 dari 5 pemain dapat mengambil boneka yang ditunjuk di baris belakang dalam dua percobaan |
| Keadilan | Uji 24 posisi latihan dan 26 posisi permainan, batas R dan 0,60 satuan, serta area kosong. Cincin hijau menjamin hadiah. Uji boneka lepas dan bertahan saat cincin oranye |
| Kontrol | Di Wi-Fi rumah yang stabil, persentil ke-95 waktu dari sentuhan hingga respons terlihat di TV maksimal 150 ms |
| Ketahanan | Main 10 sesi berturut-turut di TV RAM 2 GB tanpa muat ulang atau macet. Minimal 95% interval satu detik selama bermain mencapai 30 fps |
| Pemulihan | Putuskan HP saat membidik dan mengangkat. Sambung kembali dalam 60 detik tanpa hadiah ganda atau kesempatan hilang |
| Akhir sesi | Uji 0 hadiah, duplikat, misi tercapai lebih awal, 6 jenis unik, dan main ulang. Semua hitungan benar dan sesi baru bersih |

### Syarat lulus

- [ ] Semua target pada tabel penerimaan terpenuhi. Catat model TV, browser, HP, kondisi jaringan, hasil pengukuran, dan temuan uji keluarga.
- [ ] Uji batas pemulihan 60 detik, penolakan input sesi lama, dan pergantian mode Auto, Ringan, serta Penuh di TV fisik.

## Keputusan yang masih terbuka

Nama, jumlah kesempatan, durasi bidik, dan toleransi jepitan masih berupa usulan. Gunakan hasil uji keluarga untuk menetapkan nilai akhir.

## Fitur tambahan yang diterapkan

- **Boneka Ekspresif** berkeringat saat terbidik, menggeliat saat terangkat, dan tertawa setelah lolos dari jepitan yang hampir tepat.
- **Salah Capit** memberi satu sandal lucu. Kesempatan terpakai dan sandal masuk album tanpa menambah progres misi.
- **Super Capit** aktif sekali setelah tiga giliran tanpa boneka. Bidik tepat satu benda agar satu benda terdekat dalam radius 1,5 satuan lantai ikut terangkat. Tanda bintang emas menunjukkan benda yang akan terangkat.
- **Album Koleksi** menyimpan jumlah tangkapan enam jenis boneka, sandal, dan kotak di penyimpanan lokal browser TV. Buka lewat HP sebelum mulai, saat jeda, antargiliran, atau setelah bermain.
- **Mystery Box** berisi satu boneka acak yang bisa berupa duplikat. Kotak dan isinya sama-sama tercatat di album.
- **Boneka Nakal** berpura-pura tidur, memberi tanda seru lalu meloncat ke samping. Ia tetap bergerak selama membidik dan semua gerakan terkunci saat tombol ditekan.

## Ide permainan untuk diuji berikutnya

Ide berikut belum masuk aturan utama. Coba satu per satu agar dampaknya pada keseruan dan tingkat kesulitan mudah diamati.

- **Bebek Emas** — Pada kesempatan terakhir, satu boneka yang tersisa memakai mahkota. Jika tertangkap, pemain mendapat satu kesempatan ekstra. Bonus hanya sekali per sesi. Jika masih ada bebek, prioritaskan bebek sebagai pemakai mahkota.
- **Pesanan Penonton** — Sebelum giliran dimulai, keluarga menyebut jenis boneka yang harus diambil. Pemain memilih ikon di HP. Jika tepat, TV memberi stiker bintang pada hadiah.
- **Duet Kembar** — Dua tangkapan sejenis membuka animasi kedua boneka menari bersama saat hasil akhir. Duplikat tetap dihitung sebagai satu jenis.
