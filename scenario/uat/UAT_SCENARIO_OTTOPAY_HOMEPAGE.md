# UAT SCENARIO — OttoPay Homepage
**Proyek:** OttoPay Website  
**Fitur:** Homepage  
**Dibuat oleh:** Product Owner  
**Tanggal:** 10 Mei 2026  
**Versi:** 1.0  

---

## Informasi Dokumen

| Field | Detail |
|-------|--------|
| Test Type | User Acceptance Test (UAT) |
| Environment | Production-like / Staging |
| Penguji | Product Owner / Business Stakeholder |
| Referensi PRD | prd/prd.md |
| Kriteria Lulus | Semua skenario High Priority lulus (PASS) |

---

## Panduan Penggunaan Dokumen UAT

Dokumen ini digunakan oleh **Product Owner** atau **Business Stakeholder** untuk memverifikasi bahwa fitur yang dibangun telah memenuhi kebutuhan bisnis. Pengujian bersifat **functional** tanpa memerlukan pengetahuan teknis mendalam.

**Cara Mengisi Status:**
- ✅ PASS — Fitur berjalan sesuai ekspektasi bisnis
- ❌ FAIL — Fitur tidak berjalan sesuai ekspektasi bisnis
- ⏸️ BLOCKED — Tidak dapat diuji karena kondisi tertentu
- ⏭️ SKIP — Skenario dilewati (dengan alasan yang jelas)

---

## UAT Test Cases

### UAT-001 — Melihat Identitas & Nilai OttoPay di Homepage

| Field | Detail |
|-------|--------|
| **Test Case ID** | UAT-HP-001 |
| **Kategori** | Functional |
| **User Story** | Sebagai calon mitra, saya ingin memahami apa itu OttoPay dari halaman pertama yang saya lihat |
| **Priority** | High |
| **Scenario Type** | Positive |
| **Status** | - |

**Langkah Pengujian (Bahasa Awam):**

| # | Yang Saya Lakukan | Yang Seharusnya Terjadi |
|---|-------------------|------------------------|
| 1 | Buka browser dan ketik alamat website OttoPay | Website OttoPay terbuka |
| 2 | Lihat bagian pertama halaman yang muncul | Saya melihat gambar/banner besar dengan pesan tentang OttoPay |
| 3 | Baca pesan yang ada di banner tersebut | Pesan terlihat jelas, tidak terpotong, dan mudah dipahami |
| 4 | Pastikan pesan tersebut mencerminkan nilai utama OttoPay | Saya memahami OttoPay adalah layanan pembayaran untuk UMKM/Enterprise |

**Hasil yang Diharapkan:** Saya sebagai calon mitra langsung memahami apa itu OttoPay tanpa harus mencari informasi lebih lanjut.

**Status:** _____________ | **Catatan/Bukti:** _____________

---

### UAT-002 — Mendaftar Menjadi Mitra OttoPay

| Field | Detail |
|-------|--------|
| **Test Case ID** | UAT-HP-002 |
| **Kategori** | Functional |
| **User Story** | Sebagai calon mitra, saya ingin mendaftar menjadi mitra OttoPay langsung dari halaman depan |
| **Priority** | High |
| **Scenario Type** | Positive |
| **Status** | - |

**Langkah Pengujian (Bahasa Awam):**

| # | Yang Saya Lakukan | Yang Seharusnya Terjadi |
|---|-------------------|------------------------|
| 1 | Buka halaman utama OttoPay | Website OttoPay terbuka |
| 2 | Cari tombol bertuliskan "Daftar Menjadi Mitra" atau sejenisnya | Tombol tersebut terlihat jelas di halaman — tidak perlu scroll jauh |
| 3 | Pastikan tombol tersebut terlihat mencolok dan mudah ditemukan | Tombol memiliki warna yang berbeda dari latar dan teks yang jelas |
| 4 | Klik tombol "Daftar Menjadi Mitra" | Saya diarahkan ke halaman atau formulir pendaftaran mitra |
| 5 | Verifikasi halaman pendaftaran terbuka dengan benar | Halaman pendaftaran tampil lengkap tanpa error |

**Hasil yang Diharapkan:** Saya dapat menemukan tombol pendaftaran dengan mudah dan berhasil mengakses formulir pendaftaran mitra OttoPay.

**Status:** _____________ | **Catatan/Bukti:** _____________

---

### UAT-003 — Website Cepat Diakses

| Field | Detail |
|-------|--------|
| **Test Case ID** | UAT-HP-003 |
| **Kategori** | Non-Functional (Performance) |
| **User Story** | Sebagai calon mitra, saya ingin website OttoPay dapat diakses dengan cepat agar tidak menunggu lama |
| **Priority** | High |
| **Scenario Type** | Positive |
| **Status** | - |

**Langkah Pengujian (Bahasa Awam):**

| # | Yang Saya Lakukan | Yang Seharusnya Terjadi |
|---|-------------------|------------------------|
| 1 | Buka browser baru (jangan gunakan tab yang sudah dibuka sebelumnya) | Browser dalam kondisi bersih |
| 2 | Ketik alamat website OttoPay dan tekan Enter | Browser mulai memuat halaman |
| 3 | Perhatikan berapa lama halaman muncul sepenuhnya | Halaman tampil lengkap dalam waktu kurang dari 3 detik |
| 4 | Verifikasi semua gambar dan tombol sudah tampil | Tidak ada gambar yang masih loading atau tanda loading yang berputar |

**Hasil yang Diharapkan:** Website OttoPay terbuka dengan cepat, dalam waktu kurang dari 3 detik pada koneksi normal.

**Status:** _____________ | **Catatan/Bukti:** _____________

---

### UAT-004 — Website Dapat Diakses dari HP (Mobile)

| Field | Detail |
|-------|--------|
| **Test Case ID** | UAT-HP-004 |
| **Kategori** | Functional (Responsiveness) |
| **User Story** | Sebagai calon mitra yang menggunakan HP, saya ingin website OttoPay tetap nyaman digunakan |
| **Priority** | Medium |
| **Scenario Type** | Positive |
| **Status** | - |

**Langkah Pengujian (Bahasa Awam):**

| # | Yang Saya Lakukan | Yang Seharusnya Terjadi |
|---|-------------------|------------------------|
| 1 | Buka browser di HP (smartphone) | Browser HP terbuka |
| 2 | Ketik alamat website OttoPay | Website OttoPay mulai dimuat di HP |
| 3 | Lihat apakah tampilan website menyesuaikan ukuran layar HP | Tampilan menyesuaikan layar HP — tidak ada scroll ke samping |
| 4 | Cari banner OttoPay | Banner tampil dengan baik dan teks terbaca tanpa perlu zoom |
| 5 | Cari tombol "Daftar Menjadi Mitra" | Tombol tampil besar dan mudah ditekan dengan jari |
| 6 | Coba klik tombol dengan jari | Tombol merespons sentuhan dengan benar |

**Hasil yang Diharapkan:** Website OttoPay nyaman digunakan di HP, semua elemen tampil dengan baik dan dapat diinteraksikan dengan jari.

**Status:** _____________ | **Catatan/Bukti:** _____________

---

### UAT-005 — Tombol Daftar Tidak Mengarah ke Halaman yang Salah (Negative)

| Field | Detail |
|-------|--------|
| **Test Case ID** | UAT-HP-005 |
| **Kategori** | Functional |
| **User Story** | Sebagai calon mitra, saya tidak ingin diarahkan ke halaman yang salah saat mengklik tombol pendaftaran |
| **Priority** | High |
| **Scenario Type** | Negative |
| **Status** | - |

**Langkah Pengujian (Bahasa Awam):**

| # | Yang Saya Lakukan | Yang Seharusnya Terjadi |
|---|-------------------|------------------------|
| 1 | Buka halaman utama OttoPay | Website OttoPay terbuka |
| 2 | Klik tombol "Daftar Menjadi Mitra" | Sistem memproses klik |
| 3 | Amati halaman yang terbuka | Halaman yang terbuka adalah halaman pendaftaran mitra yang relevan, bukan halaman error atau halaman tidak relevan |
| 4 | Verifikasi judul atau konten halaman tujuan | Halaman tujuan berkaitan dengan proses pendaftaran mitra OttoPay |

**Hasil yang Diharapkan:** Tombol CTA mengarah ke halaman yang relevan dengan proses pendaftaran mitra, bukan halaman error atau halaman yang tidak berkaitan.

**Status:** _____________ | **Catatan/Bukti:** _____________

---

### UAT-006 — Informasi pada Banner Tidak Menyesatkan (Negative)

| Field | Detail |
|-------|--------|
| **Test Case ID** | UAT-HP-006 |
| **Kategori** | Content |
| **User Story** | Sebagai calon mitra, saya ingin informasi yang ditampilkan pada banner akurat dan tidak menyesatkan |
| **Priority** | Medium |
| **Scenario Type** | Negative |
| **Status** | - |

**Langkah Pengujian (Bahasa Awam):**

| # | Yang Saya Lakukan | Yang Seharusnya Terjadi |
|---|-------------------|------------------------|
| 1 | Buka halaman utama OttoPay | Website OttoPay terbuka |
| 2 | Baca pesan pada hero banner dengan seksama | Pesan terlihat jelas dan terbaca |
| 3 | Verifikasi pesan tidak mengandung informasi yang bertentangan atau menyesatkan | Pesan konsisten dan akurat menggambarkan layanan OttoPay |
| 4 | Pastikan tidak ada typo atau kesalahan penulisan pada pesan utama | Teks bebas dari typo dan kesalahan penulisan |
| 5 | Pastikan pesan CTA konsisten dengan layanan OttoPay | Teks tombol dan pesan banner saling mendukung dan konsisten |

**Hasil yang Diharapkan:** Semua konten pada homepage akurat, konsisten, dan tidak menyesatkan calon mitra.

**Status:** _____________ | **Catatan/Bukti:** _____________

---

## Lembar Ringkasan UAT

| Test Case ID | Skenario | Priority | Status | Catatan |
|--------------|----------|----------|--------|---------|
| UAT-HP-001 | Melihat identitas OttoPay di homepage | High | - | |
| UAT-HP-002 | Mendaftar menjadi mitra | High | - | |
| UAT-HP-003 | Website cepat diakses | High | - | |
| UAT-HP-004 | Website dapat diakses dari HP | Medium | - | |
| UAT-HP-005 | Tombol daftar tidak salah arah | High | - | |
| UAT-HP-006 | Informasi tidak menyesatkan | Medium | - | |

---

## Kriteria Kelulusan UAT

| Kriteria | Target |
|----------|--------|
| Total Test Cases | 6 |
| Minimum PASS untuk Go-Live | 5 dari 6 (83%) |
| Semua High Priority harus PASS | Ya (UAT-001, 002, 003, 005) |
| FAIL yang diizinkan | Maksimal 1 (hanya Medium Priority) |

---

## Tanda Tangan Persetujuan UAT

| Peran | Nama | Tanda Tangan | Tanggal |
|-------|------|--------------|---------|
| Product Owner | | | |
| QA Lead | | | |
| Development Lead | | | |
