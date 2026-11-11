# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 11



## Refleksi (150–300 kata, kata sendiri)

Minggu ini melakukan fix pada aplikasi vulnerabli yaitu owasp juice shop, pada vulnevarbility yaitu xxe data acces, hal ini terfokus pada file app\lib\xml.ts dimana memberikan akses dan subtitusi file di server, disini adalah file passwd. hal pertama yang di fix adalah flag nya. 

ide pertama adalah menghapus ekdua flag noent dan dtd seperti yang disarankan di lembar kerja cb3. tapi keputusan ini salah karena setelah test di juice shop menunujukan bahwa internal entity resolution merupakan sebuah fitur. oleh karena itu kita mengubah cara untuk mempatch. cara kedua adalah dengan hanya menghapus dtd, membiarkan noent agar internal entity tetap dapat di resolute, tetapi menambahkan flag XML_PARSE_NO_XXE, agar tidak dapat mendapatkan external entity. 

dan sebagai tambahan , kita hapus akses ke filesystem dengan menghapus xmlRegisterFsInputProviders, dengan ini, file local tidak mungkin dibobol melewati jalur xxe.

saya terpikirkan juga untuk langsung menutupi jalur upload file xml, tapi karena itu adalah challange yang seperate, saya mengambil keputusan untuk membiarkannya, jadi tetap bisa menagkses interface xml, tetapi tidak bisa melakukan xxe




## tautan ke pr

https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/pull/5

## tautan ke screencast

https://drive.google.com/file/d/1J2IzVMQ4sGuo_ebL18vb3KY4ILWS7in4/view?usp=sharing 

---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*
