# Laporan Final project DevSecOps , Rafael Deven Ang - ds-245150200111024

## A. Exploit yang difokuskan : 

Challange name : XXE Data Acccess
Kategori       :	Security Misconfiguration
OWASP 	       : Owasp 2021 A05 Security Misconfiguration 
CWE	           : CWE-611 (XML External Entity Processing)
CVSS           : 7.5 — CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N

### temuan scan:

1. scan sast custom rule : terdeteksi kerentanan pada versi vuln 
`https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/43692659726/job/132746366874`

2. regression test : versi v-vuln merah, terbukti vulnerable. 
`https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/43692659726/job/132746366880`

3. Trivy Image Scan
 pada `project/risk-register.csv`, terdapat
 VA-27	Paket OS libssl3t64 usang pada base image Debian
 dan 
 VA-28	Dependensi Node.js usang lainnya (40 HIGH/CRITICAL pada Trivy image/fs)

membuktikan seberapa pentingnya base image minimal , karena dengan dependency yang tidak dipakai tapi di load, akan membesarkan kerentanan


### sumber vulnerability

vulnerability pada owasp juice shop XXE Data Access bersumber pada file  `app\lib\xml.ts`

file ini befungsi sebagai xml parser untuk file upload, yaitu api yang digunakan dalam complaints.

kelemahan yang paling critical ada pada line  

```ts
const option = libxml2.ParseOption.XML_PARSE_NOENT | libxml2.ParseOption.XML_PARSE_DTDLOAD | libxml2.ParseOption.XML_PARSE_NOBLANKS | libxml2.ParseOption.XML_PARSE_NOCDATA
```

xml parser diberikan akses load file local melalui  `libxml2.ParseOption.XML_PARSE_DTDLOAD` dan tidak ada guard rail `libxml2.ParseOption.XML_PARSE_NO_XXE` . maka kita ubah option dari xml parser ini.

## Software Bill of Materials (SBOM) Analysis

* **Target Aplikasi:** OWASP Juice Shop v20.3.0 (`app:ci`) berbasis Debian 13.7 (Trixie).
* **Standar & Tool:** CycloneDX v1.7, di-generate menggunakan Anchore Syft v1.56.0 pada `2026-11-17T19:29:45Z`.
* **Cakupan Inventaris:** Mencakup komponen tingkat sistem operasi (`deb`) dan dependensi aplikasi Node.js (`npm`) lengkap dengan identifier **PURL** dan **CPE 2.3** untuk kebutuhan pelacakan kerentanan (CVE) otomatis.
* **Profil Stack Utama:**
  * **Backend & Real-Time:** Express (`4.22.3`), Engine.IO (`6.6.11`), Body-Parser, CORS, Cookie-Parser, serta ORM/DB (`sequelize`, `sqlite3`).
  * **Kriptografi & Web3:** `otplib` (`13.6.0` untuk TOTP/HOTP 2FA), `ethers` (`6.17.0`), `@noble/curves`, `@noble/hashes`, `crypto-js` (`3.3.0`), dan `aes-js` (`4.0.0-beta.5`).
  * **AI & Telemetri:** Vercel AI SDK (`ai@6.0.333`, `@ai-sdk/*`), OpenTelemetry (`1.10.0`), dan Scarf (`1.4.0`).
* **Catatan Keamanan & Kepatuhan:**
  * Teridentifikasi duplikasi versi pada *transitive dependencies* (seperti `debug`, `ansi-regex`, `bl`, dan `esprima`) serta penggunaan paket *legacy*/pra-rilis (`crypto-js@3.3.0`, `aes-js@4.0.0-beta.5`) yang memerlukan pemindaian kerentanan lanjutan.
  * Mayoritas lisensi bersifat permisif (**MIT**, **Apache-2.0**, **ISC**, **BSD**), dengan paket base OS menggunakan **GPL-2.0** dan **MPL-2.0**.


## B. Perbaikan

kita lakukan perbaikan pada kode yang disebut sebelumnya.


### after patch:

```ts
const option = libxml2.ParseOption.XML_PARSE_NOENT | libxml2.ParseOption.XML_PARSE_NO_XXE | libxml2.ParseOption.XML_PARSE_NOBLANKS | libxml2.ParseOption.XML_PARSE_NOCDATA
```
setelah fix, maka scan dan test hijau (pass)

`https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/43695301801`



## C. Gate, Hardening, logging

di projek ini kita pakai beberapa blocking gate, yaitu...

1. regression-test
2. sast-custom
3. secret-scan
4. exploit-as-test

semua tes ini harus pass di workflow jika ingin merge

projek sudah dilakukan hardening, memastikan distroless di dockerfile app/Dockerfile dan user non root. juga docker compose hardened di docker-compose.hardened.yml.

dengan distroless, maka dependency base os yang tidak diperlukan tidak dimasukan ke container, mengurangi attack surface.


alasan kenapa 6 volume di docker-compose.hardened.yml juga harus writeable karena saat `read_only: true` aktif, aplikasi akan crash (SQLITE_CANTOPEN / EROFS) jika 6 folder (jsdata, jsftp, jslogs, jsi18n, jsdist, jswk) tidak diberi izin tulis.

juga dilakukan logging pada file app\routes\fileUpload.ts.

```json
{"ts":"2026-11-18T08:04:52.348Z","event":"exploit_attempt","rule":"xxe-data-access","ip":"::ffff:172.20.0.1","wm":"ds-245150200111024"}
```

### bukti gate

security (regression, sast-custom ,secret scan , sast owasp,sca )
`https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/44262243905`

dast (poc, trivy , zap)
`https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/44262243763`

## D. laporan zap trivy

lpaoran bisa di cek di 


zap
`https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/44262243763/job/134659480559`

trivy
`https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/44262243763/job/134658128322`

secara ringkas, zap baseline scan menemukan beberapa kelemahan standar owasp juice shop seperti
1. 10098 Cross-Domain Misconfiguration dimana masih wildcard
2. 10038 CSP (Content-Security-Policy) header belum diatur
3. 10110 Penggunaan `bypassSecurityTrustHtml` di frontend Angular
karena hanya baseline, tidak akan menemukan kerentanan utama XXE data acces karena berifat pasif



dan hasil trivy enunjukan beberapa dependency vulnerable yang memang dipakai untuk owaps jucie shop challange lain, tapi tidak relevan dengan xxe data access, karena amsalah kita di code itu sendiri, bukan di dependency


## E. sisa risiko + keputusan

risiko xxe data acces sudah tidak ada, tidak dapat lagi melakukan xxe data acces karena sudah di blokir di konfigurasi. cvss turun ke 0 karena 100% terblokir, tidak bisa melakukan xxe sama sekali.



untuk risk lain (va 02-31) tidak dilakukan fix karena tidak ada irisan vulnerabilitas antara xxe dan va itu. maka tidak mitigated.



untuk risiko lain yang ada di 

keputusan : juice shop bersih dari kerentanan xxe data access




