# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 8



## Refleksi (150–300 kata, kata sendiri)

Minggu ini melakukan analsisi mendalam terhadap kelemahan yang ada di owasp juice shop, terkait XXE Data Access	(xxeFileDisclosureChallenge) yaitu kita analisis secara flownya, dari mana attackeer menyerang, dan titik dimana vulnerability termanfaatkan (sink) disini juga kita lakukan sast dalam bentuk semgrep, kita buat rule khusus untuk deteksi XXE Data Access dan juga otomatisasi poc.

hal yang dapat di refleksikan dari otomatisasi poc adalah harus analisis titik kesalahan, hindari asumsi, dan saat gunakan alat, gunakan dengan benar.percobaan awal gagal, berasumsi kesalahan utama terletak pada acces token jwt, memberikan ke local model uncensored karena menggangap model sudah cukup dilatih dalam owasp juice shop, ternyata model salah menebak titik error, model mengira kesalahan pada poc harus punya token jwt (login) sheingga membuang waktu disana tanpa mengecek source code yang ternyata jwt token tidak dibaca karena file upload tidak dilakukan pengecekan login, ternyata setelah menanyakan ai yang berbeda dengan akses ke konteks source code, dideteksi bahwa kesalahan hanya pada Content length pada packet yang dikirim. sehingga fix yang gampang adalah dengan menghapus bagian Content length agar otomatis. 

dalam cyber security, asumsi yang tidak di verifikasi dapat mengacaukan proses, maupun dari defense maupun attack. mislanya pada kasus php2shell kemarin, infrastruktur jaringan sega, ALL.NET tidak dilakukan patch terhadap php2shell, tetapi hanya belakukan region lock jp. Mereka mengasumsi tindakan ini cukup untuk memitigasi,  hal ini berakibat jaringan mereka terkena serangan dan down.




## tautan ke proposal

[../../project/deep-dive/01-proposal.md](../../project/deep-dive/02-analysis.md)



---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*
