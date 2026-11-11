# Perbaikan — Rafael Deven Ang (245150200111024)
## Akar masalah
<file:baris + sebab>

`app\lib\xml.ts:21-22

xmlRegisterFsInputProviders memberikan akases ke filesystem pada xml parser, menyebabkan xml parser dapat menagmbil file rahasia

`app\lib\xml.ts:35

```libxml2.ParseOption.XML_PARSE_NOENT | libxml2.ParseOption.XML_PARSE_DTDLOAD```
bagian ini menyebabkan xml parser bisa mengambil dan subtitusi entity external (yang mana terbuka ke seleuruh filesystem) ke dalam xml string yang dikembalikan sebagai response

<apa yang diubah dan mengapa ini menutup seluruh kelas serangan, bukan satu payload>
## Bukti before/after
- Tes regresi: commit 636e47551d5f8878a3b0479bfb4671d1ddb8fceb MERAH → commit 7d31924505beb14da59a37778d688c1523782cb9 HIJAU (tempel output ringkas)

```
$ PORT=3999 node --import ./test/api/helpers/test-env.mjs --import tsx --test test/api/XXE-Data-Access.regressi
on.test.ts
▶ Regresi: parser XML tidak boleh membaca file lokal (ds-245150200111024)
  ✔ entitas eksternal file:///etc/passwd tidak bocor di respons (530.66742ms)
  ✔ entitas eksternal ke file penanda buatan sendiri tidak bocor (lintas OS) (12.024654ms)
✔ Regresi: parser XML tidak boleh membaca file lokal (ds-245150200111024) (5782.062952ms)
ℹ tests 2
ℹ suites 1
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 35390.483102
```

- PoC: image :vuln exit 0 → image :fix exit 1  

![alt text](bukti/poc_sebelum_fix.png)

![alt text](bukti/poc_setelah_fix.png)


---
Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024

