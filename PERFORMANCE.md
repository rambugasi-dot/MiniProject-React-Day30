# Web Performance in Front End — Assignment Day 40

## 1. Informasi Project

- **Project:** DibiEdu — React LMS
- **Repository:** https://github.com/rambugasi-dot/MiniProject-React-Day30
- **Deployment:** https://miniproject-react-day30.netlify.app/
- **Route yang diuji:** `/` (halaman utama)
- **Build tool:** Vite
- **Browser:** Chrome (isi versi yang digunakan)
- **Audit tool:** Chrome DevTools Lighthouse
- **Kategori:** Performance, Accessibility, Best Practice, SEO

## 2. Kondisi Awal

Commit awal: `78bd8d5`

Lighthouse dijalankan sebanyak tiga kali pada halaman yang sama dengan konfigurasi audit yang sama.

| Audit | Performance | Best Practice | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| before-1 | 80 | 89 | 77 |  91 | 3,0 s | 0,004 | 0 ms |
| before-2 | 91 | 89 | 77 |  91 | 2.5 s | 0.004 | 0 ms |
| before-3 | 68 | 89 | 77 |  91 | 5.3 s | 0.004 | 10 ms |
| **Median** | **80** | **89** | **77** | **91** | 3.0 | 0.004 | 0 ms |

### Bukti audit awal

- [before-1](evidence/before-1.html)
- [before-2](evidence/before-2.html)
- [before-3](evidence/before-3.html)

## 3. Masalah pertama yang Ditemukan pada Performance

Berdasarkan hasil Lighthouse, ditemukan masalah render-blocking requests.

Salah satu sumbernya adalah stylesheet Flaticon dari CDN eksternal:

`https://cdn-uicons.flaticon.com/4.0.0/uicons-bold-rounded/css/uicons-bold-rounded.css`

Lighthouse menunjukkan estimasi penghematan sekitar 1.450 ms dari render-blocking requests.

Hal ini menunjukkan bahwa pemuatan stylesheet eksternal berpotensi menunda proses rendering awal halaman.

## 4.1. Optimasi pertama yang dilakukan: Pemuatan CSS Asinkron

File yang diubah:

- `index.html`

Perubahan:

Mengubah pemanggilan stylesheet Flaticon dari stylesheet biasa menjadi preload asinkron dengan `onload` untuk mengaktifkan stylesheet setelah selesai dimuat.

Tujuan:

- Mengurangi stylesheet yang memblokir rendering awal.
- Memungkinkan browser mengunduh stylesheet lebih awal tanpa menahan proses rendering.
- Memperbaiki pengalaman pemuatan halaman.

Commit optimasi utama: `f308f8c`

Catatan: 
Optimasi pemuatan CSS asinkron ini merupakan perbaikan pertama yang dilakukan dan dapat ditelusuri melalui commit f308f8c.

Pada perbaikan ke-2, dilakukan optimasi kedua untuk meningkatkan skor Best Practices. Karena stylesheet Flaticon dari CDN eksternal menjadi sumber penggunaan cookie pihak ketiga, ketergantungan terhadap CDN tersebut dihilangkan dengan mengganti tiga ikon Flaticon menjadi SVG lokal.

Sebagai konsekuensinya, kode preload asinkron yang sebelumnya diterapkan pada index.html juga dihapus karena stylesheet Flaticon sudah tidak digunakan lagi.

Dengan demikian, kode preload tersebut memang tidak terdapat pada versi source code terbaru. Namun, implementasi dan riwayat perbaikannya tetap dapat ditelusuri melalui commit f308f8c pada GitHub.

## 4.2. Hasil Setelah Optimasi pertama

| Audit | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| after-1 | 96 | 89 | 77 | 91 | 2,4 s | 0,003 | 130 ms |
| after-2 | 95 | 89 | 77 | 91 | 2.6 s | 0.003 | 150 ms |
| after-3 | 95 | 89 | 77 | 91 | 2.4 s | 0.003 | 170 ms |
| **Median** | **95** | **89** | **77** | **91** | 2.4 s | 0.0.003| 150 ms |

### Bukti audit setelah optimasi

- [after-1](evidence/after-1.html)
- [after-2](evidence/after-2.html)
- [after-3](evidence/after-3.html)

## 4.3. Perbandingan dan Analisis

Median Performance meningkat dari 80 menjadi 95, atau naik 15 poin.

Hasil tersebut menunjukkan peningkatan performa setelah stylesheet eksternal diubah menjadi pemuatan asinkron.

Perubahan nilai metrik LCP, CLS, dan TBT akan dianalisis berdasarkan median tiga audit sebelum dan sesudah optimasi.

## 5.1. Masalah dan perbaikan ke-2: Third Party Cookies


Pada pemeriksaan Best Practices, Lighthouse menemukan penggunaan cookie pihak ketiga yang berasal dari CDN Flaticon.

Cookie tersebut terkait dengan pemuatan stylesheet eksternal Flaticon.

Temuan ini menjadi dasar untuk mengurangi ketergantungan aplikasi terhadap CDN eksternal tersebut.

Optimasi Kedua: Mengganti Ikon dengan SVG Lokal

Perubahan yang dilakukan:

Mengganti ikon dokumen di CourseDescription.jsx dengan SVG lokal.

Mengganti ikon topi wisuda di Navbar.jsx dengan SVG lokal.

Mengganti ikon play di VideoPlayer.jsx dengan SVG lokal.

Menghapus pemanggilan stylesheet CDN Flaticon dari index.html.

Tujuan:

Menghilangkan ketergantungan ikon terhadap CDN Flaticon.

Mengurangi permintaan resource pihak ketiga.

Menghindari cookie pihak ketiga yang terkait dengan CDN tersebut.

Mempertahankan tampilan ikon pada aplikasi menggunakan SVG lokal.

## 5.2. Hasil Perbaikan ke-2 untuk Best Practice

Hasil Lighthouse setelah penggantian ikon dan penghapusan CDN Flaticon:

Sebelum
| Audit | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| after-3 | 95 | 89 | 77 | 91 | 2.4 s | 0.003 | 170 ms |

Sesudah
| after-4 | 98 | 89 | 100 | 91 | 1.7 s | 0 | 140 ms |

Bukti audit tambahan:
- [after-4](evidence/after-4.html)

Catatan: after-4 merupakan audit tambahan setelah optimasi ikon SVG lokal. Hasil ini tidak digabungkan ke dalam perhitungan median tiga audit utama.

## 6. Pengujian Fungsi

Pengujian yang dilakukan atau perlu dikonfirmasi:

Fungsi aplikasi: Pastikan halaman utama dapat dibuka dan navigasi menuju halaman materi berjalan.

Ikon: Pastikan ikon dokumen, topi wisuda, dan play tampil dengan benar.

Accessibility: Periksa navigasi menggunakan keyboard dan pastikan elemen interaktif dapat digunakan.

SEO: Periksa judul halaman, bahasa dokumen, dan meta viewport.

Isi hasil aktual pengujian setelah dilakukan.

## 7. Reproduksi Audit

1. Buka URL deployment.
2. Buka Chrome DevTools.
3. Pilih tab Lighthouse.
4. Pilih mode Navigation.
5. Pilih kategori Performance, Accessibility, Best Practice dan SEO.
6. Gunakan profil perangkat dan konfigurasi yang sama.
7. Jalankan audit sebanyak tiga kali untuk pengukuran performance

## 9. Commit

- **Commit awal:** `78bd8d5`
- **Commit optimasi utama:** `f308f8c`
- **Commit optimasi kedua:** 75fadea
.

## 10. Kesimpulan

Dua optimasi dilakukan berdasarkan temuan Lighthouse.

Optimasi pertama mengubah pemuatan stylesheet Flaticon menjadi asinkron dan meningkatkan median Performance dari 80 menjadi 95.

Optimasi kedua mengganti ikon Flaticon dengan SVG lokal serta menghapus ketergantungan terhadap CDN Flaticon. Hasil audit tambahan menunjukkan peningkatan Best Practices dari 77 menjadi 100.

Perubahan kode dapat ditelusuri melalui repository dan riwayat commit GitHub. Bukti audit sebelum dan sesudah disertakan dalam folder performance_evidence.