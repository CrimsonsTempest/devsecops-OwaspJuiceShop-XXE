# IDENTITY

> Isi SEMUA field. Ganti setiap `<...>`. File ini dipakai dosen untuk memverifikasi scope & keaslian.

- Nama            : RAFAEL DEVEN ANG
- NIM             : 245150200111024
- Watermark (WM)   : ds-245150200111024
- OWASP Primary    : A05    <!-- k = (dua_digit_terakhir_NIM mod 10) + 1 -->
- OWASP Secondary  : A03    <!-- m = ((dua_digit_terakhir_NIM div 10) mod 10) + 1 -->
- Target App       : OWASP Juice Shop   <!-- atau sesuai rotasi kelas -->
- Repo             : https://github.com/CrimsonsTempest/devsecops-245150200111024

## Deklarasi keaslian
- [x] Semua luaran adalah hasil kerja saya sendiri.
- [x] Bukti memuat watermark `ds-245150200111024`.
- [x] Saya siap menjelaskan & mereproduksi pekerjaan saat viva.

## Penggunaan bantuan AI (wajib diungkapkan)
- Tool  : <mis. ChatGPT/Copilot — untuk belajar konsep, atau "tidak ada">
- Bagian: <bagian mana yang dibantu; saya tetap memahami & bertanggung jawab penuh>

LK-01
- Tool  : Gemini dan Copilot
- Bagian: untuk menjelaskan dan fix error, 
1. error tidak bisa pull nginx pakai data seluler
2. error tidak bisa refrensi path tanpa bracket di $PWD, harusnya ${PWD}

LK-02


- Tool  : Gemini 
- Bagian: untuk membantu membentuk format dan klasifikasi owasp dari deksrpsi 1 kaliat kelemahan endpoint n

LK-03

- Tool  : LLM
- Bagian: ai digunakan dalam pembuatan tabel triage 


LK-04

- Tool  : LLM
- Bagian: ai digunakan dalam pembuatan tabel triage dan menentukan temuan prioritas berdasarkan hasil seua temuan yang ada.

LK-05

- Tool  : LLM
- Bagian: ai digunakan dalam pembuatan tabel tabel triage

LK-06

- Tool  : LLM
- Bagian: ai digunakan dalam pembuatan bagian imitigasi dalam poc, serta membantu membuat tabel mitigasi dalam bagian mitigasi inti

Vulnerability Assesment

- Tool  : LLM
- Bagian: Ai digunakan untuk membangun Vulnerability Assesment, untuk ekstraksi informasi dari lk lk yang sudah ditulis sebelumnya.

Risk Register
- Tool  : LLM
- Bagian: Ai digunakan untuk membantu membangun risk register berdasarkan hasil penemuan lk lk sebelumnya.


LK-08 readme dan 01-proposal

- Tool  : LLM gemini, chatgpt
- Bagian: ai digunakan dalam pembuatan payload, dan membantu pemahaman bagaimana payload bekerja ,exploit apa yang dimanfaatkan, dan konsep dasar fixnya bagaimana, tidak dipakai untuk menulis langsung laporan


CB2_Deep-Dive-Analisis

- Tool  : LLM nvidia nemotron, beam
- Bagian: ai digunakan dalam modifikasi script curl  ( awalnya didapat dari burp suite ato generate dari http request ) agar tidak include content length. juga dipakai untuk membuat variasi python. ai juga digunakan untuk membantu membuat tabel source sink (dengan parafrase). ai juga digunakan untuk membuat pattern semgrep fleksibel, sehingga dapat mendeteksi allow dtd dan allow entity substution dari bentuk yang pasti (pattern di file xml) ke dalam bentuk yang lebih fleksibel dimana urutan allow nya tidak pengaruh, hal ini untuk mencegah penghindaran dari semgrep dengan cara di ubah urutan allownya. 

CB3

- Tool  : LLM nvidia nemotron,claude
- Bagian: claude digunakan untuk membuat kode test xxe.  nemotron digunakan untuk membantu mencari alternatif agar internal entitty tetap bisa di resolve, mengubah saran perbaikan dari lk agar tetap menggunakan noent, tapi emnambahkan no xxe.

CB4

- Tool : LLM Gemini
- Bagian : analisis sbom untuk final.md


---
*Watermark: ds-245150200111024 — Rafael Deven Ang (245150200111024)*
