# LK-09 — Pipeline Security Gate untuk Perbaikan

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 12



## Refleksi (150–300 kata, kata sendiri)

Minggu ini menambahkan lagi github action workflow yaitu security scans, yang terdiri dari test keamanan vulnerabilitas berdasarkan test regresi, test sast custom rule untuk mendeteksi vulnerabilitas XXE, lalu melakukan scanning secrets di repository setelah commit v-vuln. selama  proses terjadi sedikit kendala di bagian build  saat instalasi dependency node. setelah mengotak atik konfigurasi dan  menggali log, solusi terakhir ternyata adalah karena versi node kurang update. dapat direfelksikan bahwa terkadang solusi untuk sebuah masalah yang terlihat kompleks dan tak terlihat jalan keluarnya dapat diselesaikan dengan sesuatu yang simpel. perlu di ingat juga bahwa kadang error message atau logs kadang dapat membuat permasalahan yang sebenarnya mudah, tetapi telihat mengerikan dan kompleks.

Penggunaan CI dan Gate dalam proses pengembangan sangat membantu dalam menangkap masalah yang ada pada kode yang ditulis, sehingga menangkap masalah lebih awal, hal ini krusial karena lebih baik sebuah kesalahan ditemukan lebih awal daripada ditemukan saat production yang beresiko merusak kepercayaan yang ada.

## Tautan 

### Merah
https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/43692659726

### Hijau
https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/43695301801


## pembahasan owasp dan sca


1. SQL Injection (CWE-89 , A03:2021 - Injection)

Terdapat pada halaman login, app/routes/login.ts, memungkinkan aktor jahat untuk melakukan sql injection untuk login, juga pada app/routes/search.ts, yang menyebabkan aktor jahat dapat melakukan secret extraction



2. Curl Pipe shell (CWE-78, A03:2021 - Injection")

Outut dari curl langsung dimasukkan ke dalam shell tanpa verifikasi checksum atau signature, hal ini dapat menyebabkan remote code execution. terdapat pada app/.github/workflows/ci.yml