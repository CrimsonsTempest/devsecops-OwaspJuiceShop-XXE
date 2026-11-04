# Analisis Deep Dive — Rafael Deven Ang (245150200111024)

## Ringkasan
Challenge: XXE Data Access (`xxeFileDisclosureChallenge`) · OWASP A05 · CWE-611 · CVSS 7.5

## Source → Sink

| File:Line | Komponen  | Deskripsi     |   
|-----------|-----------|---------------|
| Http Endpoint Server| server.ts:337    | route webserver, tidak memiliki auth|   
| Method handler xml upload| fileUpload.ts:71 | async function handleXmlUpload ({ file }: Request, res: Response, next: NextFunction)  |   
| ekstrak ke string| fileUpload.ts:78 | file to string |   
| memanggil method xml parser | fileUpload.ts:80 | xml parser menggunakan libxml2 |   
| sink1 = inisialisasi xml parser dengan akses ke filesystem | xml.ts:21   | const { xmlRegisterFsInputProviders } = await dynamicImport('libxml2-wasm/lib/nodejs.mjs') |   
| sink2 = konfigurasi dtd load dan entity substitution | xml.ts:35    | XML_PARSE_NOENT \| XML_PARSE_DTDLOAD => entity substitution + external DTD loading   |   
| Sink3 = execution, parse xml| fileUpload.ts:83 | vm.runInContext('libxml2.XmlDocument.fromString(data, { option })')         |   
| Sink4 = information leak | fileUpload.ts:83 | Error message mengandung xmlString dikembalikan ke attacker sebagai http response       |   


pertama attacker membuka halaman complain, dan mengirim payload xml yang di padding .zip . request ini di interupt dengan packet interupter seperti burp suite, lalu edit file name hapus .zip dan kirim kembali. request berisi file xml yang di tamper ini akan masuk routing server dan ke endpoint file upload, dimana file bertipe xml sehingga di siapkan untuk di parse. titik sinknya adalah ketika konfigurasi xml parser, bisa akses file system, bisa mengambil objek eksternal, dan bisa substitusi, sehingga xml string berisi file rahasia. karena endpoint xml tidak lagi dipakai, maka error, dan isi xml string yang sudah di substitusi dikembalikan ke attacker.


## Skor CVSS
Vektor: CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N — justifikasi tiap metrik.

Attack Vector (AV) = Network => webserver yang akan di serve ke network terbuka, aplikasi toko

Attack Complexity (AC) = Low =>  Tidak perlu bergantung ke kondisi yang diluar kontrol attacker, karena, ketika sudah didapat http request yang di tamper di burp suite, dapat dibuat script request yang deterministik (tidak menggunakan celah spesifik seperti timing / race condition, atau hal lain yang diluar kontrol attacker )

Privileges Required (PR) = None => tidak perlu login

User Interaction (UI) = None => attacker mengirim xml malicious, admin/ pemilik tidak perlu melakukan apa apa.

Scope (S) = Unchanged => yang ter efek hanya mesin server

Confidentiality (C) = High => password system ter leak, sangat krusial

Integrity (I) = None => tidak ada data diubah

Availability (A) = None => tidak menggangu availability






## Varian & bypass
<payload/jalur alternatif menuju tujuan serangan yang sama>

jalan alternatif sama sekali tidak ada, maupun dari route berbeda ataupun page berbeda yang melakukan hit ke api yang sama. hal ini karena satu satunya mengakses xml parser hanya denagn rute file upload, dan mengakses rute file upload hanya dari page complain ( atau langsung api hit pakai script tapi tidak dihitung disini). jadi satu satunya untuk melakukan xxe data acces adalah melalui post ke file upload


## Deteksi
- Custom rule: semgrep/XXE_Data_Access.yml (merah di v-vuln)
- PoC otomatis: poc.sh (atau poc.py sebagai alternatif)

---
Dikerjakan oleh Rafael Deven Ang  (245150200111024) — WM ds-245150200111024