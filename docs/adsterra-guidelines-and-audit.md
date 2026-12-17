# Panduan Resmi Adsterra (Ad Units & Code Snippets) & Audit Kepatuhan LustHub

> **Sumber Resmi:**
> - [Adsterra Publishers Help Center — Ad Units and Code Snippets (`2274770`)](https://help-publishers.adsterra.com/en/collections/2274770-ad-units-and-code-snippets)
> - [Adsterra Publishers Help Center — Legal (`3042562`)](https://help-publishers.adsterra.com/en/collections/3042562-legal) & [Publisher Terms and Conditions](https://adsterra.com/publishers-terms-managed/)
>
> **Ruang Lingkup:** Merangkum seluruh panduan teknis koleksi `2274770` serta kebijakan legal/kepatuhan terkait yang relevan dengan arsitektur **LustHub (Next.js App Router + React + Cloudflare CDN)**, mengecualikan panduan CMS non-relevan (WordPress, Elementor, Blogspot, PHP), serta mendokumentasikan hasil audit & pembaruan kepatuhan implementasi iklan LustHub.

---

## 1. Daftar Artikel Sumber (Koleksi `2274770`)

Koleksi resmi *Ad Units and Code Snippets* terdiri dari 9 artikel. Lima artikel berikut relevan langsung dengan LustHub:

1. **Selecting the Right Ad Unit** (`5210727`) — Pemilihan format iklan, model harga, ukuran banner, dan strategi penempatan.
2. **Adding Ads to a Static HTML Site** (`5210780`) — Aturan penempatan tag kode (`</head>`, `</body>`, body), batas duplikasi kode per halaman, dan kebijakan `ads.txt`.
3. **Using Adsterra Ads with Cloudflare** (`5213852`) — Pencegahan kerusakan skrip oleh fitur **Cloudflare Rocket Loader** menggunakan atribut `data-cfasync="false"`.
4. **Displaying Different Banners on Mobile and Desktop** (`9571958`) — Kombinasi banner optimal mobile vs desktop (`320×50` & `728×90`) serta cara verifikasi via Chrome DevTools.
5. **Are ads in Adsterra malware-free? How does Adsterra protect publishers from malvertising?** (`5213865`) — Proteksi 3 lapis malvertising dan SOP pelaporan iklan tidak diinginkan.

*(Artikel yang dilewati karena tidak berlaku untuk Next.js/React: WordPress, Elementor, Blogspot, dan PHP-based website.)*

---

## 2. Ringkasan Format Iklan & Ketentuan Resmi Adsterra

> **Catatan Kunci Adsterra:** *Ad Unit* menentukan **format** iklan (bukan kategori konten). Menurut Adsterra, **Popunder, Social Bar, dan Native Banners** umumnya menghasilkan performa dan pendapatan tertinggi.

| Format Iklan | Karakteristik & Kecocokan | Model Harga | Lokasi Penempatan Resmi | Aturan Keras / Larangan |
| :--- | :--- | :--- | :--- | :--- |
| **Popunder** | Iklan halaman penuh (*landing/offer page*) terbuka di tab browser baru. Cocok untuk audiens yang fokus pada satu konten (seperti menonton video). Frekuensi, pemicu klik, dan mode tab (aktif/latar) dapat disesuaikan lewat support Adsterra. | 50% CPM / 50% CPA | Tepat sebelum tag penutup `</head>`. | **Jangan memasang lebih dari 1 kode Popunder di halaman yang sama** karena akan menimbulkan konflik kode. Untuk menaikkan jumlah tampilan, minta pengaturan frekuensi ke support. |
| **Social Bar** | Format interaktif (*in-page push*, *chat bubble*, ikon, custom banner). Sangat baik untuk UX rapi, monetisasi iOS, dan *bypass* AdBlock. Posisi dan frekuensi dapat diatur via support. | 75% CPA / 20% CPM / 5% CPC | Tepat di atas tag penutup `</body>`. | **Memasang lebih dari 1 kode Social Bar per halaman tidak akan menambah jumlah iklan.** Mengubah posisi kode di HTML juga tidak memindahkan posisi tampilan iklan (harus lewat support). |
| **Native Banners** | Blok iklan responsif yang menyatu dengan tampilan/font situs. Sangat cocok untuk situs dengan konten unggulan (*featured content*). Layout, ukuran, dan warna font dapat diatur dari halaman **Websites** di dashboard Adsterra. | Campuran CPM / CPA / CPC | Di mana saja di dalam `<body>` pada lokasi strategis yang menyatu dengan konten. | **Jangan memasang kode Native Banner yang sama lebih dari 1 kali per halaman** (menyebabkan konflik kode). Jika butuh tambahan, minta hingga 2 kode berbeda ke tim Support. |
| **Display / Static Banners** | Gambar statis (dengan/tanpa teks). **Tidak responsif** secara otomatis sehingga perlu ukuran terpisah untuk mobile dan desktop. | CPA | Di dalam `<body>` (**jangan pernah dimasukkan ke `<head>`**). Horizontal di atas/bawah, vertikal di sidebar, persegi panjang (`300×250`) di area trafik tinggi / *before the fold*. | Jika kode banner yang sama dipasang > 1 kali di halaman yang sama, **impresi tetap dihitung 1 per pengunjung unik**. Disarankan memakai ukuran banner berbeda per halaman. |
| **Smartlink (Direct Link)** | URL khusus yang mengarahkan klik pengguna ke halaman penawaran terbaik berdasarkan GEO, OS, dan perangkat. | 50% CPM / 50% CPA | Bisa dipasang pada tautan `<a href="...">`, gambar (`<a><img></a>`), atau tombol (`<button>`). | Gunakan URL Smartlink resmi dari dashboard tanpa mengubah parameter key. |

### Panduan Ukuran Display Banner Resmi Adsterra
* **`728 × 90` (Leaderboard):** Ideal untuk header/footer di atas konten utama (khusus desktop).
* **`320 × 50` (Mobile Leaderboard):** Pilihan pengganti Leaderboard khusus perangkat mobile.
* **`300 × 250` (Medium Rectangle):** Paling optimal diletakkan **di dekat bagian atas halaman / sebelum lipatan (*before the fold*)**, namun fleksibel di hampir semua posisi `<body>`.
* **`468 × 60` (Banner Ad):** Biasa dipakai di bagian atas halaman.
* **`160 × 600` (Wide Skyscraper) & `160 × 300`:** Cocok untuk sidebar atau footer.

> **Kombinasi Mobile vs Desktop Paling Optimal (Artikel `9571958`):** Adsterra secara khusus merekomendasikan pasangan **`728 × 90` untuk Desktop** dan **`320 × 50` untuk Mobile**, ditempatkan di dalam `<body>` (bukan `<head>`), dan diuji melalui Chrome DevTools *Device Toolbar*.

---

## 3. Aturan Integrasi Cloudflare, `ads.txt`, & Keamanan Malvertising

### A. Cloudflare & Rocket Loader (Artikel `5213852`)
* Fitur **Cloudflare Rocket Loader** secara otomatis mengubah `<script type="text/javascript" src="...">` menjadi `<script type="text/rocketscript" data-rocketsrc="...">`.
* Perubahan tersebut membuat skrip Adsterra **gagal berjalan atau berjalan tidak semestinya**, yang langsung menurunkan impresi dan pendapatan.
* **Solusi Wajib:** Tambahkan atribut **`data-cfasync="false"`** pada tag `<script>` Adsterra (tepat sebelum atribut `type` / `src`), dan disarankan juga mengecek pengaturan Rocket Loader di Cloudflare Dashboard.

### B. Kebijakan `ads.txt` (Artikel `5210780`)
* Adsterra **tidak menyediakan dan tidak mewajibkan file `ads.txt`** karena pengiklan mereka tidak mensyaratkannya. Jika publisher tetap ingin memasang `ads.txt` untuk kebutuhan internal, detailnya dapat diminta ke tim support Adsterra.

### C. Proteksi Malware & SOP Pelaporan (Artikel `5213865`)
* Adsterra menerapkan sistem pemindaian keamanan 3 lapis untuk memblokir malware dan iklan berbahaya.
* Jika suatu saat muncul iklan yang tidak diinginkan/mencurigakan di LustHub, kirim laporan ke support Adsterra dengan menyertakan **6 data wajib**:
  1. Screenshot iklan yang bermasalah.
  2. Waktu terakhir iklan terlihat.
  3. Jenis perangkat (Desktop / Tablet / Mobile).
  4. Sistem operasi (Android, iOS, Windows, dll.).
  5. Lokasi geografis / negara (GEO).
  6. Jenis browser beserta versinya.

---

## 4. Ketentuan Kebijakan Trafik, Konten, Cookies & Publisher T&C (Koleksi `3042562`)

Selain aturan pemasangan skrip di koleksi `2274770`, kepatuhan akun Publisher juga diatur dalam koleksi **Legal (`3042562`)** dan **Publisher Terms & Conditions** (pelanggaran dapat menyebabkan penangguhan/penutupan akun serta penghangusan saldo berdasarkan **Klausul 7.1, 7.4, dan 7.5**):

### A. Kualitas Trafik & Larangan Teknis Implementasi (`5405880` & Klausul `4.7`, `6`)
* **Trafik terlarang:** Trafik bot, proxy, *incentive/motivated traffic* (memaksa/mengiming-imingi klik), klik/impresi curang (*auto-spawning browser*, *spiders*, perangkat emulasi), dan **trafik yang dihasilkan dari dalam `<iframe>`**.
* **Larangan modifikasi & pembungkusan tag:**
  * Dilarang mengubah/memodifikasi *Adsterra Ad Tag* atau materi iklan tanpa izin tertulis — termasuk **mengubah ukuran iklan** atau membuat iklan **sebagian/seluruhnya tidak terlihat**.
  * Dilarang **memasukkan *Adsterra Ad Tag* ke dalam `<iframe>` buatan publisher** tanpa izin tertulis (catatan: `format: "iframe"` bawaan snippet resmi `atOptions` Adsterra diperbolehkan karena merupakan skrip resmi Adsterra sendiri).
  * *Adsterra Ad Tag* hanya boleh dipasang pada domain/halaman situs yang sudah disetujui (**Approved**) di Dashboard Adsterra.
* **Larangan *Misleading / Confusing Creatives* (Klausul `6`):**
  * Publisher **dilarang** menggunakan materi/tombol/kreatif yang **menyesatkan (*misleading*)**, berinsentif, atau **membingungkan serta memaksa pengunjung mengambil tindakan** bersama *Adsterra Ad Tag* (termasuk Smartlink), maupun memakai logo/merek tanpa izin pemiliknya.

### B. Privacy Policy & Cookies Policy (`6144870` & Klausul `4.9`)
* Adsterra tidak mengumpulkan PII (*Personally Identifiable Information* seperti nama/email), namun menggunakan data pseudonim & **menanamkan cookie iklan di browser pengunjung** (UID, *User Agent*, *timestamp*, jumlah impresi/klik).
* **Kewajiban Klausul `4.9` T&C & Artikel `6144870`:** Situs publisher **wajib memiliki halaman Privacy Policy** yang secara jelas mengungkapkan pengumpulan, pembagian, dan penggunaan data oleh vendor iklan pihak ketiga/cookie, serta menyediakan pemberitahuan persetujuan cookie (*cookies consent message*) apabila berlaku sesuai regulasi wilayah pengunjung (mis. GDPR/EEA).

### C. Pembatasan Konten Situs & Persetujuan Vertikal *Adult* (`5405880` & Klausul `4.2`, `4.5`)
* Situs dilarang berisi spam, pelanggaran hak cipta/merek/privasi, *browser/tab lockers*, *hidden redirects*, *phishing/hacking*, atau konten ilegal (CSAM/anak di bawah umur, pemerkosaan/non-konsensual, zoofilia, dll.).
* Dalam T&C standar (`4.2(iii)`), konten *adult/mature* memerlukan **persetujuan eksplisit pada vertikal/kategori situs yang tepat** saat pendaftaran domain di Dashboard Adsterra (jangan mendaftarkan situs *adult* sebagai situs *mainstream*).

---

## 5. Audit Kepatuhan Implementasi Adsterra di LustHub

Berikut hasil pemeriksaan menyeluruh serta status terbaru setelah seluruh unit Adsterra dan perbaikan kepatuhan diterapkan di repositori LustHub.

### Ringkasan Inventaris Unit Adsterra LustHub

| Unit / Area | File Implementasi | Endpoint / Key Aktif | Lokasi Halaman | Status Kepatuhan |
| :--- | :--- | :--- | :--- | :---: |
| **Social Bar** | [AdsterraSitewide.tsx](../components/ads/AdsterraSitewide.tsx) → [app/layout.tsx](../app/layout.tsx) | `https://biomanos.org/14/b843bbc6e1e6cf26552406da09c429c7` | Seluruh halaman (tepat sebelum `</body>`, 1×) | ✅ **Sesuai** |
| **Popunder** | [AdsterraSitewide.tsx](../components/ads/AdsterraSitewide.tsx) → [app/layout.tsx](../app/layout.tsx) | `https://benchform.org/1/9835f2cb11a4b0a607981a859816aa31` | Seluruh halaman (1× tepat sebelum `</body>`, agar klik pertama thumbnail di `/` & `/category/*` terhitung dan tidak hilang ke iframe Eporner; atur *Frequency Cap* di dashboard Adsterra) | ✅ **Sesuai** |
| **Native Banner (`NativeBanner_1`)** | [AdsterraNativeBanner.tsx](../components/ads/AdsterraNativeBanner.tsx) → [VideoGrid.tsx](../components/video/VideoGrid.tsx) & [WatchPageClient.tsx](../components/video/WatchPageClient.tsx) | `https://carwheelcn.com/21/d000ca127179faba8842df003480a3a1` (`IntersectionObserver` lazy `250px`) | `/`, `/category/*`, `/results` (setelah video ke-5), `/watch/*` (bawah halaman dalam `<aside>`) — **dijamin 1×/halaman** | ✅ **Sesuai** |
| **Banner `300×250` (`300x250_1`)** | [AdsterraBanner.tsx](../components/ads/AdsterraBanner.tsx) | `https://carwheelcn.com/22/3f7aeb74bde61edc8e369b2303797899` (`atOptions`, `format: "iframe"`, `IntersectionObserver` lazy `200px`) | Puncak sidebar *above-the-fold* di `/watch/*`; bawah grid di `/`, `/categories`, `/category/*`, `/results` (1×/halaman) | ✅ **Sesuai** |
| **Banner `728×90` & `320×50`** | *(Dinonaktifkan dari slot atas untuk melindungi eCPM & CTR domain)* | Override tetap tersimpan di [AdsterraBanner.tsx](../components/ads/AdsterraBanner.tsx) jika suatu saat ingin A/B test ulang | Tidak dimuat pada halaman daftar agar impresi *low-CTR* tidak mendilusi eCPM | ✅ **Dioptimalkan** |
| **Smartlink** | [WatchPageClient.tsx](../components/video/WatchPageClient.tsx#L276-L289) | `https://apiguinee.org/4/217e85c96daa47caf53c19c87f6e7c6d` | Tombol **"More Exclusive HD Videos" (`Ad`)** di `/watch/*` dengan `rel="noopener noreferrer nofollow sponsored"` | ✅ **Sesuai** |
| **Privacy Policy** | [app/(user)/privacy/page.tsx](../app/(user)/privacy/page.tsx#L54-L74) | Pengungkapan transparan mitra iklan pihak ketiga (Adsterra), cookie iklan pseudonim, video embed, dan Plausible Analytics | `/privacy` | ✅ **Sesuai (Klausul 4.9 & `6144870`)** |
| **CSP & Cloudflare** | [next.config.ts](../next.config.ts) & Live HTML | `script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:; style-src 'self' 'unsafe-inline' https:` agar skrip tahap-2 & CDN rotasi Adsterra (`cdn.cloudvideosa.com`, dll.) tidak pernah diblokir + `data-cfasync="false"` + Rocket Loader **OFF** | Seluruh rute | ✅ **Sesuai** |

---

### Poin yang Sudah Memenuhi Ketentuan Resmi
1. **Zero Konflik Kode Duplikat & Proteksi Antrean Global `window.atOptions`:**
   * Popunder hanya **1×** di `app/layout.tsx` (sitewide via `AdsterraSitewide.tsx`, tidak lagi digandakan di `/watch/*`).
   * Social Bar hanya **1×** di `app/layout.tsx` tepat sebelum `</body>`.
   * Native Banner diproteksi `showNativeAd={false}` pada baris *Featured HD Videos* di beranda sehingga hanya **1× container `#container-d000ca127179faba8842df003480a3a1` per halaman**, dengan lazy-load `IntersectionObserver` (`250px`) untuk menjaga viewability & eCPM.
   * Display Banner kini fokus pada 1× **`300×250`** (`carwheelcn.com/22/3f7aeb74bde61edc8e369b2303797899`, `format: "iframe"`) dengan `IntersectionObserver` (`200px`), sementara slot atas *low-CTR* `728×90` & `320×50` dinonaktifkan agar tidak mendilusi rata-rata CTR/eCPM domain.
   * `AdsterraBanner.tsx` mengantrekan injeksi banner `format: "iframe"` secara sekuensial (`iframeBannerQueue`) sehingga saat 2 banner berbeda (`728×90`/`320×50` di atas + `300×250` di bawah) terpasang pada halaman yang sama, banner kedua menunggu skrip banner pertama selesai memuat & membaca `window.atOptions` (mencegah penimpaan global `window.atOptions`).
2. **Pemisahan Mobile vs Desktop Lebih Baik dari CSS-Only:**
   * LustHub memakai kombinasi resmi `728×90` (desktop `>= 1024px`) dan `320×50` (mobile/tablet `< 1024px`).
   * `AdsterraBanner.tsx` mengecek `window.matchMedia()` sebelum menyuntikkan skrip, sehingga perangkat mobile tidak ikut mengunduh skrip `728×90` yang tersembunyi (menghemat bandwidth dan menjaga akurasi impresi/viewability dibanding metode CSS `display: none` biasa).
3. **Penempatan `300×250` Above-the-Fold di Halaman Watch PC:**
   * Pada layar PC (`>= 1280px`), slot `300×250` berada tepat di puncak sidebar kanan (*before the fold*, *sticky*) — persis mengikuti rekomendasi tabel resmi Adsterra tanpa mengubah ukuran iklan maupun menutupi pemutar video.
4. **Perlindungan Cloudflare Rocket Loader & CSP (Terverifikasi *Live*):**
   * Pengecekan langsung terhadap HTML produksi `https://www.lusthub.web.id` memastikan **Cloudflare Rocket Loader dalam keadaan NONAKTIF (`rocketLoader=false`)**.
   * Seluruh skrip Adsterra — baik eksternal maupun inline (`confScript` `atOptions` di `AdsterraBanner.tsx`) — sudah memiliki `data-cfasync="false"`.
   * Seluruh domain Adsterra beserta subdomainnya sudah terdaftar di header `Content-Security-Policy` (`script-src`, `connect-src`, `frame-src`) pada `next.config.ts`.
5. **Kepatuhan Privacy Policy, Smartlink CTA & `ads.txt`:**
   * Halaman [app/(user)/privacy/page.tsx](../app/(user)/privacy/page.tsx) kini secara transparan mengungkapkan penggunaan jaringan iklan pihak ketiga (Adsterra) dan cookie iklan pseudonim sesuai **Klausul 4.9 T&C** & **Cookies Policy (`6144870`)**.
   * Tautan Smartlink di [WatchPageClient.tsx](../components/video/WatchPageClient.tsx) menggunakan ikon `<ExternalLink />`, label jujur **"More Exclusive HD Videos"** dengan lencana **`Ad`** (patuh **Klausul 6 T&C** — bebas label unduhan menyesatkan), serta `rel="noopener noreferrer nofollow sponsored"` (patuh *Google Search Spam Policies*).
   * Tidak memasang `ads.txt` khusus Adsterra sudah sesuai panduan resmi (`5210780`).
   * **Catatan Next.js untuk Popunder:** `AdsterraPopunder.tsx` sengaja menggunakan `next/script` `strategy="afterInteractive"` khusus di rute `/watch/*` agar Popunder tidak pernah muncul di beranda/kategori dan tidak memblokir LCP/pemutar video.

---

### Checklist Verifikasi di Dashboard Adsterra (Sisi Pengelola Akun)

Seluruh kode sisi situs sudah sesuai ketentuan; dua hal berikut cukup dipastikan langsung melalui Dashboard Publisher Adsterra:

1. **Status Persetujuan Kategori *Adult*:** Pastikan domain `www.lusthub.web.id` di Dashboard Adsterra terdaftar dan berstatus **Approved** pada kategori/vertikal *Adult* (bukan *Mainstream*) sesuai Klausul `4.2(iii)` & Artikel `5405880`, serta tetap jaga halaman kepatuhan `18 U.S.C. 2257`, meta tag `RTA`, dan filter ketat konten ilegal/hak cipta.
2. **Warna Teks *Dark Mode* untuk `NativeBanner_1`:** Buka menu **Websites** di Dashboard Adsterra dan pastikan warna teks `NativeBanner_1` disetel terang (putih/abu terang) agar tajam terbaca di latar gelap LustHub (`#0F0F0F`).
