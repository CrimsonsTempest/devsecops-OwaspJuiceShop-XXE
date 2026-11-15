
## Aturan merge:


Semua perubahan yang ada harus dilewatkan terlebih dahulu ke pull request , tidak boleh melakukan push langsung ke main

PR hanya disetujui untuk di-merge apabila kondisi job gate berikut dipenuhi


## Ambang batas

| Nama Gate         | syarat Status      | Kondisi Gagal                            |
| ----------------  | -----------------  | -----------------------------------------|
| regression-test   | Successful         | minimal 1 test regresi yang gagal                                                       |
| sast-custom       | Successful         | gagal ketika ditemukan minimal 1 temuan dari kerentanan ada di kode                     |
| secret-scan       | Successful         | gagal apabila gitleaks menemukan rahasia baru didalam repository setelah commit v-vuln  |


## alasan pembatasan gate 

blocking gate dibatasi di beberapa bagian

1. sast-custom , sast hanya dibatasi di custom rule  karena perbaikan hanya untuk pembagian tanggung jawab perbaikan, yaitu XXE Data Access, sehingga sast default akan tetap merah meskipun xxe data acces telah di fix
2. secret scan, dibatasi hanya commit setelah v-vulm, hal ini karena owasp juice shop secara bawaan membawa banyak rahasia terekspos, hal ini bukan menjadi tanggung jawab perbaikan, hanya untuk memastikan tidak ada rahasia baru masuk.


ada pula non blocking gate sebagai artefak laporan yaitu sast-owasp-report & sca-report

## pengecualian

ada kemungkinan terjadinya false positive, apabila ditemukan maka false positive harus terdokumentasi, bukan dengan mematikan gate, lakukan # nosemgrep: \<rule-id\> + alasan, atau .gitleaksignore dengan komentar alasan.


