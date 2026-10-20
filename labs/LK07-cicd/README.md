# <Kode LK> — <Judul>

> Salin folder ini menjadi `labs/LKxx-...>/` dan isi. Sertakan watermark & refleksi.

- Nama / NIM : Rafael Deven Ang (245150200111024)
- Watermark  : ds-245150200111024
- Minggu     : 7



## Ringkasan: apa yang dilakukan pipeline Anda (trigger, job, step).

ci berguna untuk melakukan vrifikasi aplikasi dalam app/ atau owasp juice shop image bisa jalan (di minggu ini direktori app masih kosong jadi testing ke image owasp juice shop). trigger yang dipasang adalah trigger pull request, dimana ci akan berjalan tiap kali ada pull request. jobnya adalah  build test, melakukan cek jika app/Dockerfile ada, jika tidak maka melakukan pull ke image docker owasp juice shop, lalu melakukan test running. stepnya ada ambil kode repo, build image local atau remote, lalu smoke test.



## Tangkapan layar run hijau + tautan run di tab Actions.

bukti berhasil: 
![alt text](Tangkapan-layar-run-hijau.png)
https://github.com/Devsecops-Filkom-2026/devsecops-245150200111024/actions/runs/39118645089


## Penjelasan singkat tiap step workflow dengan kata-kata sendiri.


steps

1. ambil kode dari repo, 
```actions/checkout@v4``` digunakan untuk pull berdasarkan tag v4


2. Build image (atau pakai image publik bila belum ada app/)

```          if [ -f app/Dockerfile ]; then
            docker build -t app:ci ./app
            echo "image=app:ci" >> "$GITHUB_OUTPUT"
          else
            docker pull bkimminich/juice-shop
            echo "image=bkimminich/juice-shop" >> "$GITHUB_OUTPUT"
          fi
```

script itu melakukan pengecekan apakah app sudah ada di app, jika iya maka melakukan docker build,  jika belum maka akan pull dari docker image, 
3. 
```
      - name: Smoke test (aplikasi benar-benar bisa jalan)
        run: |
          docker run -d --rm -p 3000:3000 --name app "${{ steps.build.outputs.image }}"
          for i in $(seq 1 30); do
            curl -sf http://localhost:3000 > /dev/null && ok=1 && break || sleep 3
          done
          docker stop app || true
          [ "${ok:-0}" = "1" ] && echo "App up" || { echo "App tidak merespons"; exit 1; }
```

bagian itun melakukan docker run, image hasil build local atau hasil pull, docker akan stop setelah berhasil atau 30 kali percobaan (dengan delay 3 detik tiap percobaan) gagal.

## E.2 Branch protection (opsional, nilai plus)


![alt text](Branch-protection.png)


## Refleksi (150–300 kata, kata sendiri)

berhasil melakukan setup CI berbentuk build test dimana ci akan melakukan cek terhadap isi app/ atau image juice shop , dan melakukan test curl. dipasang trigger dalam bgentuk pull request sehingga steelah menulis ci config, maka membuat branch baru dan membuat pull reuqest, disana melakukan smoke testnya melalui github actions local. gagal 3 kali karena percobaan pertama melakukan running di windows host untuk running github actions, gagal scriptnya.  selanjutnya coba lagi dengan perubahan ci memakai shell bash, tetap gagal. akhirnya melakukan instalasi ulang github actions pada wsl, lalu mengubah lagi script ci agar jalan tanpa config shell bash. lalu melakukan push dan lakukan lagi pull request, kali ini ci berhasil.

refleksi: lakukan pengecekan kecocokan environtment dan script sebelum mengeksekusi. bash tidak native di windows sehingga kurang efektif untuk dicoba meskipun sudah set shell bash.



---
*Dikerjakan oleh Rafael Deven Ang (245150200111024) — WM ds-245150200111024*
