# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 5


## Cara menjalankan


## Ringkasan alert 

1. nyalakan owasp juice shop

```
docker compose up -d
```

dengan isi compose :

```
services:
  juice-shop:
    image: bkimminich/juice-shop
    container_name: juice-shop
    ports:
      - "3000:3000"
    restart: unless-stopped
```
![alt text](image-1.png)

2. buat plan.yml

```
env:
  contexts:
    - name: juice
      urls: [ "http://host.docker.internal:3000" ]
  parameters:
    failOnError: false
    progressToStdout: true
jobs:
  - type: spider
    parameters:
      url: "http://host.docker.internal:3000"
      maxDuration: 2            # menit; batasi agar tidak terlalu lama
  - type: passiveScan-wait
  - type: report
    parameters:
      template: traditional-html
      reportDir: /zap/wrk
      reportFile: zap-baseline
      reportTitle: "DAST Baseline Juice Shop - ds-245150200111024"
  - type: report
    parameters:
      template: traditional-json
      reportDir: /zap/wrk
      reportFile: zap-baseline
```
3. jalankan dast


```
docker run --rm -v "$PWD/labs/LK05-dast:/zap/wrk:rw" zaproxy/zap-bare \
  zap.sh -cmd -autorun /zap/wrk/plan.yaml
```

![alt text](image.png)


4. ekstrak hasil dast-baseline ke file


```
python3 - > labs/LK05-dast/extract-dast-baseline.txt <<'PY'
import json, pathlib, collections
d = json.loads(pathlib.Path('labs/LK05-dast/zap-baseline.json').read_text())
site = d['site'][0]
risk = {'3':'High','2':'Medium','1':'Low','0':'Info'}
print('target    :', site['@name'])
print('jml alert :', len(site['alerts']))
print()
print(f"{'Risk':7} {'#inst':5}  CWE   Alert")
c = collections.Counter()
for a in sorted(site['alerts'], key=lambda x:-int(x['riskcode'])):
    c[risk[a['riskcode']]] += 1
    print(f"{risk[a['riskcode']]:7} {a['count']:>5}  {a.get('cweid','-'):>4}  {a['alert']}")
print('\nper risiko:', dict(c))
PY
```

5. buat plan-active.yml

```
env:
  contexts:
    - name: juice
      urls: [ "http://host.docker.internal:3000" ]
  parameters: { failOnError: false, progressToStdout: true }
jobs:
  - type: spider
    parameters: { url: "http://host.docker.internal:3000", maxDuration: 3 }
  - type: passiveScan-wait
  - type: activeScan
    parameters: { maxRuleDurationInMins: 2, maxScanDurationInMins: 20 }
  - type: report
    parameters:
      template: traditional-html
      reportDir: /zap/wrk
      reportFile: zap-active
      reportTitle: "DAST Active Juice Shop - ds-245150200111024"
  - type: report
    parameters:
      template: traditional-json
      reportDir: /zap/wrk
      reportFile: zap-active
```

6. jalankan dast active

```
docker run --rm -v "$PWD/labs/LK05-dast:/zap/wrk:rw" zaproxy/zap-bare \
  zap.sh -cmd -autorun /zap/wrk/plan-active.yaml
```
![alt text](<Screenshot 2026-09-28 224518.png>)

7. ekstrak hasil dast-active 


```
python3 - > labs/LK05-dast/extract-dast-active.txt <<'PY'
import json
import pathlib
import collections

data = json.loads(pathlib.Path('labs/LK05-dast/zap-active.json').read_text())
site = next(site for site in data['site'] if site['alerts'])

risk = {'3': 'High', '2': 'Medium', '1': 'Low', '0': 'Info'}
print('target    :', site['@name'])
print('jml alert :', len(site['alerts']))
print()
print(f"{'Risk':7} {'#inst':5}  CWE   Alert")

counts = collections.Counter()
for alert in sorted(site['alerts'], key=lambda item: -int(item['riskcode'])):
    level = risk[alert['riskcode']]
    counts[level] += 1
    print(f"{level:7} {alert['count']:>5}  {alert.get('cweid', '-'):>4}  {alert['alert']}")

print('\nper risiko:', dict(counts))
PY
```




## Ringkasan alert (Bagian D.1) + tabel per risiko.

### baseline

| Risk | #inst | CWE | Alert |
| --- | --- | --- | --- |
| Medium | 5 | 693 | Content Security Policy (CSP) Header Not Set |
| Medium | 4 | 264 | Cross-Domain Misconfiguration |
| Low | 5 | 497 | Timestamp Disclosure - Unix |
| Info | 5 | -1 | Modern Web Application |


per risiko: {'Medium': 2, 'Low': 1, 'Info': 1}


### active


| Risk   | Instances | CWE | Alert |
|--------|----------:|----:|-------|
| Medium | 5 | 693 | Content Security Policy (CSP) Header Not Set |
| Medium | 5 | 264 | Cross-Domain Misconfiguration |
| Medium | 1 | 311 | HTTP Only Site |
| Low    | 5 | 497 | Timestamp Disclosure - Unix |
| Info   | 5 | -1 | Modern Web Application |
| Info   | 3 | 0 | User Agent Fuzzer |

per risiko: {'Medium': 3, 'Low': 1, 'Info': 2}




## Tabel triage (Bagian E) dengan pemetaan OWASP.


Baseline

| ID | Alert | Risk | CWE | OWASP | Nyata/Noise | Catatan |
|---|---|---|---|---|---|---|
| ZAP-01 | CSP Header Not Set | Medium | 693 | A05:2021 | Nyata | Header CSP tidak diatur,sehingga terbuka celah untuk xss dan script injection. |
| ZAP-02 | Cross-Domain Misconfiguration | Medium | 264 | A05:2021 | Nyata | `Access-Control-Allow-Origin: *` , yang berarti kebijakan CORS terlalu longgar dan dapat memperbolehkan akses lintas domain dari sumber yang tidak terpercaya, ini dapat membuat domain lain mengakses data sensitif. |
| ZAP-03 | Timestamp Disclosure - Unix | Low | 497 | A01/A04:2021 | Nyata | Timestamp yang terekspos bukan informasi yang penting yang dengan sendirinya berbahaya, tapi disarankan untuk disembunyikan karena dapat menjadi bagian dari rencana yang elaborate |
| ZAP-04 | Modern Web Application | Info | -1 | - | Noise | Informational alert saja; bukan celah keamanan langsung, hanya menunjukkan aplikasi berbasis web modern. |

Active

| ID | Alert | Risk | CWE | OWASP | Nyata/Noise | Catatan |
|---|---|---|---|---|---|---|
| ZAP-01 | CSP Header Not Set | Medium | 693 | A05:2021 | Nyata | Header CSP tidak diatur,sehingga terbuka celah untuk xss dan script injection.  |
| ZAP-02 | Cross-Domain Misconfiguration | Medium | 264 | A05:2021 | Nyata | `Access-Control-Allow-Origin: *` , yang berarti kebijakan CORS terlalu longgar dan dapat memperbolehkan akses lintas domain dari sumber yang tidak terpercaya, ini dapat membuat domain lain mengakses data sensitif. |
| ZAP-03 | HTTP Only Site | Medium | 311 | A02:2021 | Nyata | Target hanya tersedia melalui HTTP dan koneksi HTTPS gagal. Gunakan HTTPS untuk melindungi data saat transit; verifikasi relevansinya untuk lingkungan deployment. |
| ZAP-04 | Timestamp Disclosure - Unix | Low | 497 | A01/A04:2021 | Nyata | Timestamp yang terekspos bukan informasi yang penting yang dengan sendirinya berbahaya, tapi disarankan untuk disembunyikan karena dapat menjadi bagian dari rencana yang elaborate  |
| ZAP-05 | Modern Web Application | Info | -1 | - | Noise | Informational alert saja; bukan celah keamanan langsung, hanya menunjukkan aplikasi berbasis web modern. |
| ZAP-06 | User Agent Fuzzer | Info | 0 | - | Noise | ZAP menguji respons terhadap variasi User-Agent; alert ini sendiri tidak menunjukkan kerentanan. |

## Alert kandidat untuk verifikasi aktif/manual

kandidat untuk divrifikasi adalah yang medium, yaitu  Content Security Policy (CSP) Header Not Set dan Cross-Domain Misconfiguration pada dast pasif, sedangkan aktif mendapatkan 1 lagi yaitu  HTTP Only Site


## Refleksi (150–300 kata, kata sendiri)
<Apa yang dikerjakan, kendala yang dihadapi, dan yang dipelajari. Hindari menyalin.>

melakukan testing dast pada aplikasi juice shop, dan menemukan beberapa vulnerability yang jika pada aplikasi nyata, perlu segera di fix.

dast pasif hanya membaca network https dan https, dan tidak mealkukan manipulasi input, sehingga tidak memungkinkan untuk medapatkan vulnerability seperti sqli dan xss. dast pasif tidak intrusif dan sifatnya amna untuk di run, tetapi tidak mencerminkan keseluhana vulenrability sistem. disitulah dast active bekerja.


tetapi sedikit perlu dipertanyakan pada dast active tidak banyak perbedaan dibanding dast pasif, bedanya hanya menemukan HTTP Only Site sebagai vulnerability baru, tapi tidak menemukan kelemahan seperti injeksi,xss. dast active dilakukan lebih dari 1 kali menghasilkan hasil yang sama. 
setelah mencari tau sedikit, saya mendapatkan infromasi bahwa dast active zap default tidak mampu melakukan rendering javascript dan hanya membaca html statis pada single page app seperti owasp juice shop.
karena form login tidak pernah diraih oleh dast zap, maka celah injection yang seharusnya ada tidak ditemukan dast zap.

## Deklarasi Pengunaan AI


ai digunakan dalam pembuatan tabel tabel triage

---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*
