# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 4


## Ringkasan

Pada lk kali ini, melakukan sast pada owasp juice shop, dimana artinya melakukan scanning pada kode yang ada, dan di deteksi kelemahan secara pola penulisan kode yang tidak aman yang dideteksi melalui ruleset, dimana ruleset ini bisa dibuat sendiri, atau ambil dari registry publik. Lalu setelah itu, melakukan analisa tiap triage yang ditemukan dan klasifikasikan sebagai tp dan fp beserta alasannya  lalu melakukan remapping ke owasp 2021.

statistik temuan:

Total Temuan: 43

Jumlah TP vs FP:

- True Positive (TP): 31
- False Positive (FP): 12

Sebaran Severity:
- WARNING: 28
- ERROR: 13
- MEDIUM: 2


Kategori OWASP yang paling sering muncul adalah A03:2021 (Injection), muncul sebanyak 13 kali (terdiri dari 9 True Positive dan 4 False Positive).


owasp main A05: di juice shop, ditemukan beberapa kelemahan Security Misconfiguration yaitu serveindex aktif pada direktori direktori yang harusnya privat dan tidak di ekspos. yaitu pada sast 37 sampai 41, yang adalah direktori berikut
 /infrastructure
 /ftp, 
 /.well-known, 
 /encryptionkeys, 
 dan support/logs

 owasp secondary A03 : di juice shop , injection adalah bahaya utama disini dengan kemunculan 13 kali dengan 9 bersifat tp. misalnya sast 36 dengan command injection yang menyebabkan RCE, dan sast 32 yang adalah classic sql injection pada login page.

## Bagian G — Menulis aturan sendiri 

menulis aturan di aturan-saya.yml, membuat aturan deteksi-raw-query-sequelize , dimana mendeteksi pattern sequelize.query(...)  atau pemanggilan fungsi .query(...) pada objek database apa pun di dalam kode JavaScript/TypeScript. karena orm sering kali menjadi celah sql injection
## Langkah yang dilakukan

1. Melakukan semgrep pada juice shop dalam bentuk sariff dan json

"""

docker run --rm \
  -v "$PWD/ds-245150200111024-target:/ds-245150200111024-target" \
  -v "$PWD/labs/LK04-sast:/out" \
  semgrep/semgrep semgrep scan \
  --config p/owasp-top-ten --config p/javascript \
  --sarif -o /out/semgrep.sarif \
  /ds-245150200111024-target
"""

dan

"""
docker run --rm \
  -v "$PWD/ds-245150200111024-target:/ds-245150200111024-target" \
  -v "$PWD/labs/LK04-sast:/out" \
  semgrep/semgrep semgrep scan \
  --config p/owasp-top-ten --config p/javascript \
  --json -o /out/semgrep.json \
  /ds-245150200111024-target
"""



2. ekstrak haisl ke txt untuk di analisa

python3 - > output.txt <<'PY'
import json, pathlib
d = json.loads(pathlib.Path('labs/LK04-sast/semgrep.json').read_text())
print('| ID | Aturan | Lokasi | Severity | OWASP | TP/FP | Alasan |')
print('|---|---|---|---|---|---|---|')
for i, r in enumerate(sorted(d['results'], key=lambda x: x['path']), 1):
    rid = r['check_id'].split('.')[-1]
    path = r['path'].split('-target/', 1)[-1]
    ow = (r['extra'].get('metadata', {}).get('owasp') or ['-'])
    ow = ow[0] if isinstance(ow, list) else ow
    ow = str(ow).split(' - ')[0]
    print(f"| SAST-{i:02d} | `{rid}` | `{path}:{r['start']['line']}` | "
          f"{r['extra']['severity']} | {ow} |  |  |")
PY



3. membuat aturan sendiri dan eksekusi

"""
docker run --rm -v "$PWD/ds-245150200111024-target:/ds-245150200111024-target" -v "$PWD/labs/LK04-sast:/out" semgrep/semgrep semgrep scan --config /out/aturan-saya.yml --json -o /out/aturan-saya-out.json /ds-245150200111024-target
"""


## tabel triage

| ID | Aturan | Lokasi | Severity | OWASP | TP/FP | Alasan |
|---|---|---|---|---|---|---|
| SAST-01 | `github-actions-mutable-action-tag` | `.github/workflows/ci.yml:188` | WARNING | A08:2021 |  TP | Action pakai mutable tag @v2 (coverallsapp) yg bisa di-repoint owner; pin ke SHA + komentar versi. |
| SAST-02 | `gha-curl-pipe-shell` | `.github/workflows/ci.yml:359` | ERROR | A03:2021 |  TP | Pola curl|sh tanpa checksum/signature ke Heroku CLI; server/CDN di-hijack = RCE di runner. |
| SAST-03 | `github-actions-mutable-action-tag` | `.github/workflows/codeql-analysis.yml:23` | WARNING | A08:2021 |  TP | uses github/codeql-action/init@v3 pakai mutable tag; pin ke SHA. |
| SAST-04 | `github-actions-mutable-action-tag` | `.github/workflows/codeql-analysis.yml:34` | WARNING | A08:2021 |  TP | uses github/codeql-action/autobuild@v3 pakai mutable tag; pin ke SHA. |
| SAST-05 | `github-actions-mutable-action-tag` | `.github/workflows/codeql-analysis.yml:36` | WARNING | A08:2021 |  TP | uses github/codeql-action/analyze@v3 pakai mutable tag; pin ke SHA. |
| SAST-06 | `github-actions-mutable-action-tag` | `.github/workflows/image_actions.yml:30` | WARNING | A08:2021 |  TP | uses actions/checkout@v6 pakai mutable major tag; pin ke SHA. |
| SAST-07 | `github-actions-mutable-action-tag` | `.github/workflows/image_actions.yml:33` | WARNING | A08:2021 |  TP | uses calibreapp/image-actions@main pakai branch main; paling berisiko di-repoint, pin ke SHA. |
| SAST-08 | `github-actions-mutable-action-tag` | `.github/workflows/image_actions.yml:42` | WARNING | A08:2021 |  TP | uses peter-evans/create-pull-request@v8 pakai mutable major tag; pin ke SHA. |
| SAST-09 | `run-shell-injection` | `.github/workflows/update-challenges-ebook.yml:22` | ERROR | A03:2021 |  TP | ${{ github.ref_name }} masuk ke run: (wget URL); pola shell-injection valid, pindah ke env:. |
| SAST-10 | `run-shell-injection` | `.github/workflows/update-challenges-www-legacy.yml:27` | ERROR | A03:2021 |  TP | ${{ github.ref_name }} masuk ke run: if DEST_FILE (update-challenges-www-legacy:27); pola valid meski trigger terbatas. |
| SAST-11 | `run-shell-injection` | `.github/workflows/update-challenges-www-legacy.yml:36` | ERROR | A03:2021 |  TP | ${{ github.ref_name }} masuk ke run: snippets/echo (www-legacy:36); pola valid, pindah ke env:. |
| SAST-12 | `run-shell-injection` | `.github/workflows/update-challenges-www.yml:27` | ERROR | A03:2021 |  TP | ${{ github.ref_name }} masuk ke run: if DEST_FILE (www:27); pola valid meski trigger terbatas. |
| SAST-13 | `run-shell-injection` | `.github/workflows/update-challenges-www.yml:36` | ERROR | A03:2021 |  TP | ${{ github.ref_name }} masuk ke run: snippets/echo (www:36); pola valid, pindah ke env:. |
| SAST-14 | `npm-missing-minimum-release-age` | `.npmrc:1` | MEDIUM | A08:2021 |  FP | Aturan salah sasaran: file hanya berisi package-lock=false, tak ada install paket/registry. |
| SAST-15 | `express-sequelize-injection` | `data/static/codefixes/dbSchemaChallenge_1.ts:5` | ERROR | A03:2021 |  FP | Bukan kode asli yang dieksekusi server. Ini hanyalah teks soal kuis di UI website yang menampilkan contoh kode rentan untuk dicari perbaikannya (fixes). |
| SAST-16 | `express-sequelize-injection` | `data/static/codefixes/dbSchemaChallenge_3.ts:11` | ERROR | A03:2021 |  FP | Sama seperti SAST-15, sekadar teks soal kuis UI untuk menampilkan contoh kode rentan, bukan kode backend asli. |
| SAST-17 | `aws-subnet-has-public-ip-address` | `data/static/codefixes/iacLeakedKeyChallenge_1.tf:17` | WARNING | A01:2021 |  FP |Bukan konfigurasi infrastruktur asli yang di-deploy. Ini hanyalah teks soal kuis di UI website yang menampilkan contoh Terraform rentan untuk dicari perbaikannya (fixes). |
| SAST-18 | `insecure-load-balancer-tls-version` | `data/static/codefixes/iacLeakedKeyChallenge_1.tf:159` | WARNING | A02:2021 |  FP | Sama seperti SAST-17, sekadar teks soal kuis UI untuk menampilkan contoh konfigurasi rentan, bukan infrastruktur asli. |
| SAST-19 | `aws-subnet-has-public-ip-address` | `data/static/codefixes/iacLeakedKeyChallenge_2.tf:17` | WARNING | A01:2021 |  FP | Sama seperti SAST-17, sekadar teks soal kuis UI untuk menampilkan contoh konfigurasi rentan, bukan infrastruktur asli. |
| SAST-20 | `insecure-load-balancer-tls-version` | `data/static/codefixes/iacLeakedKeyChallenge_2.tf:159` | WARNING | A02:2021 |  FP | Sama seperti SAST-17, sekadar teks soal kuis UI untuk menampilkan contoh konfigurasi rentan, bukan infrastruktur asli. |
| SAST-21 | `aws-subnet-has-public-ip-address` | `data/static/codefixes/iacLeakedKeyChallenge_3_correct.tf:17` | WARNING | A01:2021 |  FP | Sama seperti SAST-17, sekadar teks soal kuis UI untuk menampilkan contoh konfigurasi rentan, bukan infrastruktur asli. |
| SAST-22 | `insecure-load-balancer-tls-version` | `data/static/codefixes/iacLeakedKeyChallenge_3_correct.tf:159` | WARNING | A02:2021 |  FP | Sama seperti SAST-17, sekadar teks soal kuis UI untuk menampilkan contoh konfigurasi rentan, bukan infrastruktur asli. |
| SAST-23 | `express-sequelize-injection` | `data/static/codefixes/unionSqlInjectionChallenge_1.ts:6` | ERROR | A03:2021 |  FP | Sama seperti SAST-15, sekadar teks soal kuis UI untuk menampilkan contoh kode rentan, bukan kode backend asli. |
| SAST-24 | `express-sequelize-injection` | `data/static/codefixes/unionSqlInjectionChallenge_3.ts:10` | ERROR | A03:2021 |  FP | Sama seperti SAST-15, sekadar teks soal kuis UI untuk menampilkan contoh kode rentan, bukan kode backend asli. |
| SAST-25 | `npm-missing-minimum-release-age` | `frontend/.npmrc:1` | MEDIUM | A08:2021 |  FP | Sama spt SAST-14: frontend/.npmrc hanya berisi package-lock=false, bukan risiko supply-chain. |
| SAST-26 | `aws-subnet-has-public-ip-address` | `infrastructure/terraform/networking.tf:18` | WARNING | A01:2021 |  TP | map_public_ip_on_launch=true di infrastructure/terraform; subnet publik by-design tapi tetap dicatat. |
| SAST-27 | `insecure-load-balancer-tls-version` | `infrastructure/terraform/networking.tf:160` | WARNING | A02:2021 |  TP | Listener HTTP + private_key RSA hardcoded di aws_iam_server_certificate; kunci bocor di repo. |
| SAST-28 | `hardcoded-jwt-secret` | `lib/insecurity.ts:54` | WARNING | A07:2021 |  TP | Secret/key hardcoded di lib/insecurity.ts (HMAC pa4qacea.. & RSA privateKey utk jwt.sign); challenge disengaja. |
| SAST-29 | `express-res-sendfile` | `routes/fileServer.ts:32` | WARNING | A04:2021 |  TP | res.sendFile(path.resolve(ftp/, file)) hanya cek includes('/'); bypass via null-byte/traversal (Poison Null Byte). |
| SAST-30 | `express-res-sendfile` | `routes/keyServer.ts:14` | WARNING | A04:2021 |  TP | res.sendFile(path.resolve(encryptionkeys/, file)) tanpa allowlist; bisa unduh kunci JWT. |
| SAST-31 | `express-res-sendfile` | `routes/logfileServer.ts:14` | WARNING | A04:2021 |  TP | res.sendFile(path.resolve(logs/, file)) tanpa allowlist; bisa unduh log sensitif. |
| SAST-32 | `express-sequelize-injection` | `routes/login.ts:34` | ERROR | A03:2021 |  TP | SQLi login klasik: email & hash(password) diinterpolasi ke SELECT ... WHERE; identitas Juice Shop. |
| SAST-33 | `express-res-sendfile` | `routes/quarantineServer.ts:14` | WARNING | A04:2021 |  TP | res.sendFile(path.resolve(ftp/quarantine/, file)) hanya cek slash; path traversal. |
| SAST-34 | `express-open-redirect` | `routes/redirect.ts:18` | WARNING | A01:2021 |  TP | res.redirect(toUrl) dgn cek startsWith(allowlist) yg bisa di-bypass (prefix attack). |
| SAST-35 | `express-sequelize-injection` | `routes/search.ts:23` | ERROR | A03:2021 |  TP | SQLi search: criteria diinterpolasi ke SELECT ... LIKE; identitas unionSqlInjection/dbSchema challenge. |
| SAST-36 | `code-string-concat` | `routes/userProfile.ts:65` | ERROR | A03:2021 |  TP | eval(code) dari username (SSTI): eksekusi kode server-side langsung, kritis. |
| SAST-37 | `express-check-directory-listing` | `server.ts:268` | WARNING | A05:2021 |  TP | serveIndex aktif di /infrastructure; directory listing disengaja utk challenge. |
| SAST-38 | `express-check-directory-listing` | `server.ts:288` | WARNING | A05:2021 |  TP | serveIndex aktif di /ftp; directory listing disengaja utk directoryListingChallenge. |
| SAST-39 | `express-check-directory-listing` | `server.ts:292` | WARNING | A05:2021 |  TP | serveIndex aktif di /.well-known; directory listing membuka enumerasi. |
| SAST-40 | `express-check-directory-listing` | `server.ts:296` | WARNING | A05:2021 |  TP | serveIndex aktif di /encryptionkeys; listing + serveKeyFiles = kunci bocor. |
| SAST-41 | `express-check-directory-listing` | `server.ts:300` | WARNING | A05:2021 |  TP | serveIndex aktif di /support/logs; listing + serveLogFiles utk accessLogDisclosureChallenge. |
| SAST-42 | `aws-subnet-has-public-ip-address` | `terraform/networking.tf:18` | WARNING | A01:2021 |  TP | map_public_ip_on_launch=true di terraform/ (duplikat infra); sama spt SAST-26. |
| SAST-43 | `insecure-load-balancer-tls-version` | `terraform/networking.tf:160` | WARNING | A02:2021 |  TP | Listener HTTP + private key hardcoded di terraform/ (duplikat); sama spt SAST-27. |




## Pembahasan 5 temuan prioritas beserta alasannya.



1. SAST-36 (code-string-concat di routes/userProfile.ts)

    - Alasan: Memicu Server-Side Template Injection (SSTI) via eval(), memungkinkan eksekusi kode jarak jauh (RCE) dan pengambilalihan server penuh.

2. SAST-32 (express-sequelize-injection di routes/login.ts)

    - Alasan: SQL Injection di endpoint login, memungkinkan penyerang melakukan bypass autentikasi dan mengambil alih akun.

3. SAST-02 (gha-curl-pipe-shell di .github/workflows/ci.yml)

    - Alasan: Penggunaan curl | sh tanpa verifikasi di CI/CD, berisiko RCE pada GitHub runner jika URL sumber di-hijack.

4. SAST-09 (run-shell-injection di .github/workflows/update-challenges-ebook.yml)

    - Alasan: Shell injection dari variabel ${{ github.ref_name }}, memungkinkan eksekusi perintah berbahaya via nama branch atau tag.

5. SAST-35 (express-sequelize-injection di routes/search.ts)

    - Alasan: SQL Injection pada fungsi pencarian, membuka celah untuk eksfiltrasi dan pencurian isi database.


## Perbandingan dengan LK03 — jenis masalah apa yang ditemukan SAST tetapi luput dari SCA, dan sebaliknya. 

masalah yang ditemukan di sast hanya fokus ke external libraries, dimana kode tersebut tidak secara langsung ditulis di source code, fokus pada owasp A06:2021 ,  Vulnerable and Outdated Components. sedankan sca fokus pada pattern penulisan source code yang tidak aman, dan sering ditemukan atau sudah dikenali pola vulnerabilitynya. kesalahan pada penulisan kode akan luput dari sca, tapi keslahan pada dependency external akan luput dari sast.


## Refleksi (150–300 kata, kata sendiri)
<Apa yang dikerjakan, kendala yang dihadapi, dan yang dipelajari. Hindari menyalin.>

melakukan sast pada owasp juice shop dan menemukan banyak kelemahan yang secara sengaja ditulis untuk dianalisa dan dipelajari kelemahannya, sast disini menghilight kesalahn penulisan kode yang dapat dibobol attacker, jadi kesalahan coder secara langsung. saat membuat aplikasi perlu untuk melakukan analisa terhadap kode yang anda tulis, salah satunya adalah dengan melakukan sast sebelum deploy. juga menemukan adanya false positive, dimana kode yang secara otomatis oleh tool dideteksiberpotensi bahaya, tapi tidak berbahaya secara actual, karena suatu hal. disini ditemukan banyak false positive pada codefixes dimana owasp jucice shop memberikan contoh kode yang vulenrable dan memberikan quiz bagaimana melakukan patch pada unsafe code tersebut sehingga tidak melakukan kesalahan yang sama. oleh karena itu , hasil sast masih perlu di analsisa dengan nuance, tidak diterima secara mentahan. sast adalah tool yang bagus tapi, sast tidak menjamin keamanan, ada contoh di kelemahan owasp05 yaitu password admin default admin123 ( dosen pak eko memprektikan di kelas ada kelemahan ini saat lk 2 ) , dimana sast tidak bisa mendapatkan ini karena bukan bagian dari code, sednagkan attacker sudah pasti mencoba ini. oleh karena itu sast saja tidak cukup dalam memastikan keamanan software.

## Screencast (bila diwajibkan)
- Tautan: <asciinema/loom/drive> — tampilkan watermark/NIM di layar.



## Deklarasi Pengunaan AI

ai digunakan dalam pembuatan tabel triage dan menentukan temuan prioritas berdasarkan hasil seua temuan yang ada.

---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*
