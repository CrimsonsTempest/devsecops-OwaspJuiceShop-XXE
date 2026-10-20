# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 1

## Langkah yang dilakukan
1. buat container nginx (docker sudah ada)
2. buat kode php
3. menyajikan web php dari docker 
4. config git

## Hasil & bukti
- Output/berkas: `<nama file>` (mis. trivy-fs-ds-<NIM>.json)
- Tangkapan layar: ![bukti-php.png](bukti-php.png) ,  ![bukti-nginx.png](bukti-nginx.png)
- Pemetaan OWASP: A05 

## Refleksi (150–300 kata, kata sendiri)
<Apa yang dikerjakan, kendala yang dihadapi, dan yang dipelajari. Hindari menyalin.>

melakukan buat docker container dengan code yang ditulis sendiri, sedikit maslaah karena guidenya ditujukan untuk terminal linux sehingga seidkit masalah di terminal windows - powershell didalam vscode, sehingga butuh bantuan tool AI


## Deklarasi Pengunaan AI
- Tool  : Gemini dan Copilot
- Bagian: untuk menjelaskan dan fix error, 
1. error tidak bisa pull nginx pakai data seluler
2. error tidak bisa refrensi path tanpa bracket di $PWD, harusnya ${PWD}
3. seharusnya qourtes tidak hanya di pwd, jadi "$PWD":/var/www/html salah, harusnya "${PWD}:/var/www/html"

belajar bagaimana docker membungkus kode dan dependency secara deterministik

## Screencast (bila diwajibkan)
- Tautan: <asciinema/loom/drive> — tampilkan watermark/NIM di layar.

---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*

