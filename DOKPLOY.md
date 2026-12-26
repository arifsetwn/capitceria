# Deploy Capit Ceria di Dokploy

Buat **Application** dari GitHub atau Git URL. Gunakan satu domain khusus di root karena TV dan HP berbagi server HTTP dan WebSocket yang sama.

| Pengaturan | Nilai |
|---|---|
| Repository | https://github.com/arifsetwn/capitceria.git |
| Branch | main |
| Build Type | Dockerfile |
| Dockerfile | Dockerfile |
| Build Context | . (root repo) |
| Replicas | 1 |
| Domain path | / |
| Container Port | 5198 |
| Health check | GET /healthz |

1. Arahkan DNS ke server Dokploy. Tambahkan domain dengan HTTPS dan sertifikat Let's Encrypt. Gunakan Container Port pada domain tanpa memublikasikan port host tambahan. [Dokumentasi domain Dokploy](https://docs.dokploy.com/docs/core/domains/others).
2. Image sudah menyetel NODE_ENV=production dan PORT=5198. Jika domain sudah tetap, isi variabel runtime PUBLIC_URL dengan origin HTTPS sebenarnya, misalnya `https://capit.example.com`. Bila dikosongkan, QR memakai host permintaan dan X-Forwarded-Proto dari proxy.
3. Deploy. Cek /healthz mengembalikan ok, buka / di TV lalu pindai QR. Pastikan HP membuka /hp?code=… dengan HTTPS dan bisa menggerakkan capit. Proxy tambahan harus meneruskan WebSocket pada /.
4. Bila perlu, jalankan `node tests/smoke.js https://capit.example.com` dari checkout lokal setelah npm ci. Ganti domain contoh terlebih dahulu.

Setiap ruang berada dalam memori satu proses. Restart atau deploy memutus sesi. Jadwalkan pembaruan saat tak ada pemain. Album disimpan di browser TV per origin. Tidak perlu volume, database, atau token di repo.

## Verifikasi Docker lokal

```sh
docker build -t capitceria:verify .
docker run --rm -d --name capitceria-check -p 127.0.0.1:15198:5198 -e PUBLIC_URL=https://capit.example.com capitceria:verify
node tests/smoke.js http://127.0.0.1:15198 https://capit.example.com
docker stop capitceria-check
```
