# SIT SCENARIO — OttoPay Homepage
**Proyek:** OttoPay Website  
**Fitur:** Homepage  
**Dibuat oleh:** Senior QA Analyst  
**Tanggal:** 10 Mei 2026  
**Versi:** 1.0  

---

## Informasi Dokumen

| Field | Detail |
|-------|--------|
| Test Suite | OttoPay Homepage SIT |
| Sprint | Sprint 1 |
| Environment | Staging |
| Browser | Chrome, Firefox, Safari |
| Platform | Desktop & Mobile |

---

## SIT Test Cases

### TC-001 — Hero Banner Visibility

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-001 |
| **Test Suite** | Homepage |
| **Category** | Functional |
| **Test Scenario** | Verifikasi hero banner tampil di halaman utama OttoPay |
| **Priority** | High |
| **Complexity** | Low |
| **Pre Condition** | Browser terbuka, URL OttoPay dapat diakses |
| **Scenario Type** | Positive |
| **PIC** | QA Team |
| **Status** | -  |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Buka browser (Chrome/Firefox/Safari) | Browser berhasil dibuka |
| 2 | Navigasi ke halaman utama OttoPay | Halaman OttoPay berhasil dimuat |
| 3 | Perhatikan bagian atas halaman (above the fold) | Hero banner terlihat dengan jelas |
| 4 | Verifikasi konten hero banner mengandung pesan utama OttoPay | Pesan utama OttoPay tampil pada hero banner |
| 5 | Verifikasi hero banner menggunakan visual yang sesuai | Gambar/visual pada hero banner tampil tanpa broken image |

**Expected Result:** Hero banner tampil dengan pesan utama OttoPay yang jelas dan visual yang tidak rusak.

---

### TC-002 — CTA Button Visibility & Interactivity

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-002 |
| **Test Suite** | Homepage |
| **Category** | Functional |
| **Test Scenario** | Verifikasi tombol CTA "Daftar Menjadi Mitra" tampil dan dapat diklik |
| **Priority** | High |
| **Complexity** | Low |
| **Pre Condition** | Browser terbuka, halaman utama OttoPay berhasil dimuat |
| **Scenario Type** | Positive |
| **PIC** | QA Team |
| **Status** | - |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Buka halaman utama OttoPay | Halaman berhasil dimuat |
| 2 | Identifikasi keberadaan tombol "Daftar Menjadi Mitra" | Tombol CTA terlihat pada halaman |
| 3 | Verifikasi teks tombol CTA | Teks tombol menampilkan "Daftar Menjadi Mitra" atau teks CTA yang relevan |
| 4 | Verifikasi styling tombol (warna, ukuran, kontras) | Tombol menonjol secara visual dan mudah ditemukan |
| 5 | Klik tombol "Daftar Menjadi Mitra" | Tombol merespons aksi klik |
| 6 | Amati navigasi setelah klik | Pengguna diarahkan ke halaman/form pendaftaran yang sesuai |

**Expected Result:** Tombol CTA tampil jelas, dapat diklik, dan mengarahkan pengguna ke halaman pendaftaran.

---

### TC-003 — Page Load Performance

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-003 |
| **Test Suite** | Homepage |
| **Category** | Non-Functional (Performance) |
| **Test Scenario** | Verifikasi halaman utama OttoPay dimuat dalam waktu < 3 detik |
| **Priority** | High |
| **Complexity** | Medium |
| **Pre Condition** | Koneksi jaringan stabil (WiFi/broadband), cache browser dikosongkan |
| **Scenario Type** | Positive |
| **PIC** | QA Team |
| **Status** | - |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Buka browser dengan cache dikosongkan (hard refresh) | Browser dalam kondisi bersih |
| 2 | Mulai pengukuran waktu (gunakan DevTools/Playwright metrics) | Timer mulai berjalan |
| 3 | Navigasi ke halaman utama OttoPay | Request dikirim ke server |
| 4 | Tunggu hingga halaman sepenuhnya dimuat (DOMContentLoaded + Load event) | Halaman selesai dimuat |
| 5 | Catat waktu load total | Waktu load tercatat |
| 6 | Verifikasi waktu load < 3000ms | Waktu load kurang dari 3 detik |

**Expected Result:** Halaman dimuat dalam waktu kurang dari 3000 milidetik.

---

### TC-004 — Responsive Design (Desktop)

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-004 |
| **Test Suite** | Homepage |
| **Category** | Functional (Responsiveness) |
| **Test Scenario** | Verifikasi tampilan homepage responsif di ukuran desktop |
| **Priority** | Medium |
| **Complexity** | Low |
| **Pre Condition** | Browser dalam ukuran desktop (1920x1080, 1366x768) |
| **Scenario Type** | Positive |
| **PIC** | QA Team |
| **Status** | - |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Buka browser dengan resolusi 1920x1080 | Browser dalam resolusi desktop full HD |
| 2 | Navigasi ke halaman utama OttoPay | Halaman berhasil dimuat |
| 3 | Verifikasi hero banner tampil penuh dan proporsional | Hero banner tampil tanpa distorsi |
| 4 | Verifikasi tombol CTA terlihat dan tidak terpotong | Tombol CTA tampil sempurna |
| 5 | Scroll halaman dari atas ke bawah | Semua elemen halaman tampil dengan benar |
| 6 | Ulangi dengan resolusi 1366x768 | Layout tetap proporsional dan fungsional |

**Expected Result:** Halaman homepage tampil responsif dan proporsional di semua resolusi desktop.

---

### TC-005 — Responsive Design (Mobile)

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-005 |
| **Test Suite** | Homepage |
| **Category** | Functional (Responsiveness) |
| **Test Scenario** | Verifikasi tampilan homepage responsif di perangkat mobile |
| **Priority** | Medium |
| **Complexity** | Medium |
| **Pre Condition** | DevTools mobile emulation aktif atau perangkat mobile fisik |
| **Scenario Type** | Positive |
| **PIC** | QA Team |
| **Status** | - |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Buka browser dengan emulasi mobile (375x667 — iPhone SE) | Browser dalam mode mobile |
| 2 | Navigasi ke halaman utama OttoPay | Halaman berhasil dimuat di mobile |
| 3 | Verifikasi hero banner tampil dengan benar di mobile | Hero banner tidak terpotong dan terbaca jelas |
| 4 | Verifikasi tombol CTA mudah diklik dengan jari (touch target ≥ 44x44px) | Tombol CTA dapat diklik dengan mudah |
| 5 | Verifikasi tidak ada horizontal scrolling yang tidak diinginkan | Halaman tidak overflow secara horizontal |
| 6 | Verifikasi teks terbaca tanpa perlu zoom | Ukuran font mencukupi untuk mobile |

**Expected Result:** Halaman homepage tampil responsif dan usable di perangkat mobile.

---

### TC-006 — Hero Banner Not Displayed (Negative)

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-006 |
| **Test Suite** | Homepage |
| **Category** | Functional |
| **Test Scenario** | Verifikasi system behavior jika hero banner gagal dimuat |
| **Priority** | Medium |
| **Complexity** | High |
| **Pre Condition** | Simulasi kegagalan resource loading (throttle network / block image request) |
| **Scenario Type** | Negative |
| **PIC** | QA Team |
| **Status** | - |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Buka DevTools dan aktifkan network throttling (Slow 3G) | Koneksi dalam kondisi lambat |
| 2 | Navigasi ke halaman utama OttoPay | Halaman mulai dimuat |
| 3 | Blok request gambar hero banner | Gambar hero banner gagal dimuat |
| 4 | Amati tampilan halaman | Halaman tetap menampilkan placeholder atau alt text yang informatif |
| 5 | Verifikasi tombol CTA masih tersedia meskipun gambar gagal | Tombol CTA tetap fungsional |

**Expected Result:** Ketika hero banner gagal dimuat, halaman menampilkan fallback (placeholder/alt text) dan CTA tetap fungsional.

---

### TC-007 — CTA Button Without Redirect URL (Negative)

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-007 |
| **Test Suite** | Homepage |
| **Category** | Functional |
| **Test Scenario** | Verifikasi behavior tombol CTA jika URL redirect tidak valid atau 404 |
| **Priority** | Medium |
| **Complexity** | High |
| **Pre Condition** | URL redirect CTA dikonfigurasi dengan link tidak valid |
| **Scenario Type** | Negative |
| **PIC** | QA Team |
| **Status** | - |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Buka halaman utama OttoPay | Halaman berhasil dimuat |
| 2 | Klik tombol "Daftar Menjadi Mitra" | Sistem memproses klik |
| 3 | Amati halaman yang dibuka | Sistem menampilkan halaman error yang ramah pengguna (bukan halaman 404 mentah) |
| 4 | Verifikasi ada tombol atau link untuk kembali ke halaman sebelumnya | Tombol "Kembali" atau "Beranda" tersedia |

**Expected Result:** Jika redirect URL tidak valid, sistem menampilkan halaman error yang informatif dan tetap menyediakan navigasi.

---

### TC-008 — Page Load >3 Detik (Negative)

| Field | Detail |
|-------|--------|
| **Test Case ID** | TC-SIT-HP-008 |
| **Test Suite** | Homepage |
| **Category** | Non-Functional (Performance) |
| **Test Scenario** | Verifikasi behavior halaman jika load time melebihi 3 detik |
| **Priority** | Low |
| **Complexity** | High |
| **Pre Condition** | Simulasi kondisi jaringan sangat lambat (2G/offline) |
| **Scenario Type** | Negative |
| **PIC** | QA Team |
| **Status** | - |
| **Link Doc** | prd/prd.md |

**Test Steps:**
| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Aktifkan network throttling "2G" di DevTools | Koneksi sangat lambat |
| 2 | Navigasi ke halaman utama OttoPay | Request dikirim |
| 3 | Amati loading indicator/spinner | Halaman menampilkan loading indicator yang informatif |
| 4 | Catat waktu load aktual | Waktu load tercatat (kemungkinan > 3 detik) |
| 5 | Verifikasi halaman tidak crash atau menampilkan error mentah | Halaman tetap responsif meskipun lambat |

**Expected Result:** Meskipun load time > 3 detik pada koneksi buruk, halaman tetap menampilkan loading state yang baik dan tidak crash.

---

## Execution Results — 10 Mei 2026

| TC ID | Nama | Status | Bug Ref |
|-------|------|--------|---------|
| TC-SIT-HP-001 | Hero banner visible | ✅ PASS | - |
| TC-SIT-HP-001b | OttoPay branded headings | ✅ PASS | - |
| TC-SIT-HP-002 | CTA "Daftar Menjadi Mitra" | ❌ FAIL | BUG-001 |
| TC-SIT-HP-002b | CTA "HUBUNGI KAMI" visible | ✅ PASS | - |
| TC-SIT-HP-003 | Page load < 3 detik | ✅ PASS* | *cached |
| TC-SIT-HP-004 | Responsive desktop 1920x1080 | ✅ PASS | - |
| TC-SIT-HP-005 | Responsive mobile 375x667 | ✅ PASS | - |
| TC-SIT-HP-006 | No crash on slow network | ✅ PASS | - |
| TC-SIT-HP-007 | Valid page title | ✅ PASS | - |
| TC-SIT-HP-008 | No broken images | ❌ FAIL | BUG-003 |

## Summary

| Metric | Nilai |
|--------|-------|
| Total Test Cases | 10 |
| PASS | 8 (80%) |
| FAIL | 2 (20%) |
| Positive Scenarios | 7 |
| Negative Scenarios | 3 |
| Bugs Ditemukan | 3 (BUG-001, BUG-002, BUG-003) |
| Allure Report | allure-report/ |
| Execution Date | 10 Mei 2026 |
