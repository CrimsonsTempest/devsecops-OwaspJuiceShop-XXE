# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 8



## Refleksi (150–300 kata, kata sendiri)

Minggu ini melakukan lagi serangan xxe, tapi kali ini fokus ke mengakses credentials dari server, sbeelumnya melakukan untuk solve Deprecated Interface, dimana interface file xml yang termasuk legacy code b2b , tidak di tutup dengan seharusnya, disini exploit yang sama kita manfaatkan lagi, untuk akses file:///etc/passwd. di sini kita sadar bahwa  fungsi lama yang tidak dipakai lagi, (deprecated interface) yang kita kira sudah kita tutup, dapat datang lagi sebagai masalah kalau tidak dibersihkan dengan tuntas. mengingat juga xml parsing memiliki beberapa masalah disekitarnya dibanding json parsing, maka harus sedikit lebih teliti untuk parsing xml dengan memberikan akses minimal. juga bahwa perlunya verifikasi di back end juga, tidak boleh mempercayai front end secara mentah, salah satu resikonya adalah seperti method yang kita pakai, packet dapat di intercept dan di tamper. tapi dengan menutup xml  parsing secara total tidak mensolve vulnerability, hanya menutup attack surface, ketika dibuka lagi, maslahanya tetap ada. salah satu cara lain untuk mempersulit (tidak menghentikan) intercept juga bisa dengan menggunakan application layer encryption, sehingga payload di enkripsi, dan bad actor harus mencari kunci di aplikasi front end untuk kuncinya , lalu bisa mengubah dengan benar. tentu saja ini hanyalah defense in depth, keamanan tambahan, permaslahan utama ada pada xml parsernya yang harus kita patch, yang lain tidak se penting xml parser.




## tautan ke proposal

[../../project/deep-dive/01-proposal.md](../../project/deep-dive/01-proposal.md)



---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*
