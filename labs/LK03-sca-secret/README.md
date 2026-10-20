# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 2


## Ringkasan eksekutif 

Di hand on kali ini, mencari vulnerability pada owasp juice shop, dan mendapatkan banyak kelemahan, dianytaranya kelemahan didalam dependency node js, di base image, dan scerets yang terleak.




## Cara menjalankan 
1. clone owasp juice shop  

"cd devsecops-<nim>                      # repo tugas Anda
mkdir -p labs/LK03-sca-secret
git clone --depth 200 https://github.com/juice-shop/juice-shop.git ds-<NIM>-target"


2. buat cache trivy  
"docker volume create trivy-cache"



3. lakukan npm install

"docker run --rm -v "$PWD/ds-<NIM>-target:/app" -w /app node:20-alpine \
  npm install --package-lock-only --ignore-scripts --no-audit --no-fund
"


4. pemindaian sca

"
docker run --rm \
  -v "$PWD/ds-<NIM>-target:/ds-<NIM>-target" \
  -v "$PWD/labs/LK03-sca-secret:/out" \
  -v trivy-cache:/root/.cache/ \
  aquasec/trivy fs --scanners vuln \
  --severity HIGH,CRITICAL \
  --format json -o /out/trivy-fs.json /ds-<NIM>-target
"

"docker run --rm \
  -v "$PWD/ds-<NIM>-target:/ds-<NIM>-target" \
  -v "$PWD/labs/LK03-sca-secret:/out" \
  -v trivy-cache:/root/.cache/ \
  aquasec/trivy fs --scanners vuln --severity HIGH,CRITICAL \
  --format table -o /out/trivy-fs.txt /ds-<NIM>-target

head -40 labs/LK03-sca-secret/trivy-fs.txt
"


5. sca image

"
docker run --rm \
  -v "$PWD/labs/LK03-sca-secret:/out" \
  -v trivy-cache:/root/.cache/ \
  aquasec/trivy image --severity HIGH,CRITICAL \
  --format json -o /out/trivy-image.json \
  bkimminich/juice-shop
  "


"
docker run --rm \
  -v "$PWD/labs/LK03-sca-secret:/out" \
  -v trivy-cache:/root/.cache/ \
  aquasec/trivy image --severity HIGH,CRITICAL \
  --format table -o /out/trivy-image.txt \
  bkimminich/juice-shop"

  6. scan secrets


  "
  docker run --rm \
  -v "$PWD/ds-<NIM>-target:/repo" \
  -v "$PWD/labs/LK03-sca-secret:/out" \
  zricethezav/gitleaks:latest detect \
  --source=/repo \
  --report-format json --report-path=/out/gitleaks-history.json \
  --redact
  "

"
docker run --rm \
  -v "$PWD/ds-<NIM>-target:/repo" \
  -v "$PWD/labs/LK03-sca-secret:/out" \
  zricethezav/gitleaks:latest detect \
  --source=/repo --no-git \
  --report-format json --report-path=/out/gitleaks-worktree.json \
  --redact
"


7. ambil package.json.bak dari server juice


"
cd labs/LK03-sca-secret
curl -so package.json.bak http://localhost:3000/ftp/package.json.bak%2500.md 
docker run --rm -v "$PWD:/src" -v trivy-cache:/root/.cache/ \
  aquasec/trivy fs --scanners vuln --severity HIGH,CRITICAL .
cd ../..
"

kode dimodif karena tidak works


## Tabel triage dari Bagian G.3.

| ID | Temuan | Tipe | Severity | Versi terpasang | Versi perbaikan | OWASP | Prioritas | Rekomendasi |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SCA-01 | CVE-2023-46233 pada nama-paket crypto-js | dependency | CRITICAL | 3.3.0 | 4.2.0 |A06 & A02 | Tinggi | naikkan versi paket |
| SCA-02 | CVE-2026-71851 pada nama-paket crypto-js | dependency | CRITICAL | 3.3.0 | 4.0.0 | A06 & A02 | Tinggi | naikkan versi paket |
| SCA-03 | CVE-2020-15084 pada nama-paket express-jwt | dependency | HIGH | 0.1.3 | 6.0.0 | A06 , A05 & A01 | Tinggi | naikkan versi paket atau isi pengaturan algorithms |
| SCA-04 | GHSA-5mrr-rgp6-x4gr pada nama-paket marsdb | dependency | CRITICAL | 0.6.11 | - (Unfixed) | A06 & A03 | Tinggi | ganti dependency (unfixed) |
| SCA-05 | CVE-2019-10744 pada nama-paket lodash | dependency | CRITICAL | 2.4.2 | 4.17.12 | A06 & A04 | Tinggi | naikkan versi paket |
| SCA-06 | CVE-2026-59873 pada nama-paket tar | dependency | CRITICAL | 6.2.1 | 7.5.19 | A06 & A05 | Tinggi | naikkan versi paket, atau ubah pengaturan maxReadSize |
| SCA-07 | CVE-2026-23745 pada nama-paket tar | dependency | CRITICAL | 6.2.1 | 7.5.3 | A06 & A01 | Tinggi | naikkan versi paket |
| SCA-08 | CVE-2026-53486 pada nama-paket decompress | dependency | CRITICAL | 4.2.1 | - (Unfixed) | A06 & A01 | Tinggi | Ganti dependency dan terapkan sanitization input file. |
| SCA-09 | CVE-2024-37890 pada nama-paket ws | dependency | HIGH | 7.4.6 | 5.2.4, 6.2.3, 7.5.10, 8.17.1 |A06 ,  A05 & A04 | Sedang | naikkan versi paket, atur opsi maxHeaderSize pada server WebSocket |
| SCA-10 | CVE-2017-18214 pada nama-paket moment | dependency | HIGH | 2.0.0 | 2.19.3 | A06 & A04 | Sedang | naikkan versi paket |
| IMG-01 | CVE-2026-14456 pada libssl3t64 | OS package | HIGH | 3.5.6-1~deb13u2 | 3.5.7-1~deb13u2 | A06 | Sedang | Perbarui base image |
| SEC-01 | Private Key di file worktree & history | secret | CRITICAL | — | — | A02/A07 | Tinggi | rotasi kunci kriptografi, pindah ke secret store, bersihkan histori Git |
| SEC-02 | Generic API Key di file worktree & history | secret | HIGH | — | — | A02/A07 | Tinggi | rotasi kredensial, pindah ke secret store |
| SEC-03 | JWT di file worktree & history | secret | HIGH | — | — | A02/A07 | Tinggi | invalidasi token, rotasi kredensial, pindah ke secret store |
| SEC-04 | AWS Access Key ID di file worktree | secret | CRITICAL | — | — | A02/A07 | Tinggi | invalidasi token, rotasi kredensial, pindah ke secret store |
| SEC-05 | GitHub Personal Access Token (PAT) di history commit | secret | HIGH | — | — | A02/A07 | Tinggi | invalidasi token, rotasi kredensial, pindah ke secret store |
| SEC-06 | Database Connection String (plaintext) di file worktree | secret | CRITICAL | — | — | A02/A07 | Tinggi | invalidasi token, rotasi kredensial, pindah ke secret store |
| SEC-07 | Slack Bot Token / Webhook di history commit | secret | MEDIUM | — | — | A02/A07 | Sedang | invalidasi token, rotasi kredensial, pindah ke secret store |
| SEC-08 | Stripe Secret Key / API Payment di file worktree & history | secret | CRITICAL | — | — | A02/A07 | Tinggi | invalidasi token, rotasi kredensial, pindah ke secret store |
| SEC-09 | GCP Service Account JSON Key di file worktree | secret | CRITICAL | — | — | A02/A07 | Tinggi | invalidasi token, rotasi kredensial, pindah ke secret store |
| SEC-10 | Discord Webhook URL terekspos di histori commit | secret | LOW | — | — | A02/A07 | Rendah | invalidasi token, rotasi kredensial, pindah ke secret store |

## Perbandingan hasil scan filesystem vs image, dan gitleaks histori vs worktree.

filesystem lebih ke paket library dependensi kode , image adalah kesalan dari aplikasi jadi dan sistem operasi.

gitleaks di worktree lebih bahaya karena secretnya masih di versi terbaru dari aplikasi, kalau ada orang yang hanya download versi terbaru tanpa riwayat masih akan menyimpan rahasianya. sedangkan di history harus dilakukan sedikit penggalian karena di versi sekarang sudah dicabut.



## G.1 Ringkas jumlah temuan

== trivy-fs.json ==
per severity : {'HIGH': 40, 'CRITICAL': 8}
total temuan : 48
paket teratas: [('multer', 10), ('tar', 9), ('jsonwebtoken', 6), ('lodash', 3), ('minimatch', 3)]

== trivy-image.json ==
per severity : {'HIGH': 45, 'CRITICAL': 8}
total temuan : 53
paket teratas: [('multer', 10), ('tar', 9), ('jsonwebtoken', 6), ('lodash', 3), ('minimatch', 3)]



## Analisis kategori fokus 


A05 adalah kesalahan yang dilakukan saat konfigurasi, biasanya dimana masalahnya bisa diubah dengan perubahan pengaturan yang tidak besar dan bukan kesalahan yang mendasar dari aplikasinya, disini ada pada kondigurasi algoritma enkripsi jwt ( jwt auth bisa dibypas kalau tidak diatur verifikasinya) . ada juga pada tar yang dapat menjadi gzip bomb jika tidak diabatasi di pengaturan maxReadSize. selanjutnya pada dependency ws , yang jika jumlah header banyak melewati batas akan menyebabkan crash, ubah config maxHeaderSize.

A03 adalah injeksi , dimana input user yang tidak dapat dipercaya dimasukan ke interpreter tanpa di sanitasi sehingga menyebabkan user dapat melakukan hal yang tidak seharusnya diperbolehkan/ tidak diinginkan seperti eksekusi perintah tifak diinginkan atau eksekusi perintah dengan data rahasia. disini ada di marsdb yaitu command injection 


## Refleksi (150–300 kata, kata sendiri)
<Apa yang dikerjakan, kendala yang dihadapi, dan yang dipelajari. Hindari menyalin.>

belajar bahwa kadang app yang kita buat perlu menggunakan external libraries untuk membangunnya demi kecepatan delivery, tapi dependency itu bisa juga bermasalah dan kita harus tetap waspada dan melakukan pengecekan karena hampir tidak ada sistem yang tanpa kesalahan, hanya susah ditemukan. juga harus memerhatikan saat menggunakan image karena juga berpotensi bocor, bahkan os populer seperti debian. selanjutnya harus ingat untuk selalu consius dalam menaruh rahasia dan keys. jangan dimasukan di dalam git, dan jika termasuk dan tercommit , segera hapus rahasia, lalu bersihkan history agar tetap aman, dan lakukan invalidasi dan rotasi untuk kunci.

selanjutnya juga belajar bahwa banyak tool yang dapat digunakan untuk menemukan kesalahan dalam suatu system seperti trivy dan gitleak, alat ini dapat anda gunakan untuk emngamankan sistem anda, tapi juga dapat digunakan oleh bad actors untuk menemukan celah dalam sistem anda jika diberikan kesempatan untuk melakukan scanning, olah karena itu , anda harus menjadi ornag pertama yang tau kelemahan sistem anda agar dapat di patch sebelum bad actors memanfaatkan itu dan menjadikan zero day exploit


# Deklarasi Pengunaan AI

ai digunakan dalam pembuatan tabel triage 

---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*

