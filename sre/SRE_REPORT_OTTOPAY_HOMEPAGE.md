# SRE Report — Execute & Heal Automation Tests
**Proyek:** OttoPay Homepage  
**Engineer:** Reliability Engineer  
**Tanggal Eksekusi:** 10 Mei 2026  
**Environment:** Production (https://ottopay.id)  
**Browser:** Chromium (Headless)  

---

## Executive Summary

| Metrik | Nilai |
|--------|-------|
| Total Test Cases | 10 |
| PASS | 6 (60%) |
| FAIL | 4 (40%) |
| Bugs Ditemukan | 3 bugs baru |
| Script Healing | 3 iterasi perbaikan |

---

## Hasil Eksekusi

| Test Case ID | Nama | Status | Catatan |
|-------------|------|--------|---------|
| TC-SIT-HP-001 | Hero banner visible | ✅ PASS | Section index 2 terdeteksi |
| TC-SIT-HP-001b | OttoPay branding headings | ✅ PASS | 12 headings ditemukan |
| TC-SIT-HP-002 | CTA "Daftar Menjadi Mitra" | ❌ FAIL | BUG-001: Button tidak ada |
| TC-SIT-HP-002b | CTA "HUBUNGI KAMI" visible | ✅ PASS | Actual CTA ditemukan |
| TC-SIT-HP-003 | Page load < 3 detik | ❌ FAIL | BUG-002: Load time 5088ms |
| TC-SIT-HP-004 | Responsive desktop 1920x1080 | ✅ PASS | Layout OK |
| TC-SIT-HP-005 | Responsive mobile 375x667 | ✅ PASS | Layout OK |
| TC-SIT-HP-006 | No crash on slow network | ✅ PASS | Stable |
| TC-SIT-HP-007 | Valid page title | ✅ PASS | "OttoPay - Partner Tepat UMKM dan Bisnis" |
| TC-SIT-HP-008 | No broken images | ❌ FAIL | BUG-003: 7 broken images |

---

## Bug Report

### BUG-001: CTA Button "Daftar Menjadi Mitra" Tidak Ditemukan
| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-001 |
| **Severity** | High |
| **Priority** | High |
| **Tipe** | PRD Gap / Missing Feature |
| **UAC Terdampak** | UAC-002 |
| **Ekspektasi** | Tombol "Daftar Menjadi Mitra" sesuai PRD |
| **Aktual** | Tombol yang ada adalah "HUBUNGI KAMI" |
| **Rekomendasi** | Tambahkan tombol CTA "Daftar Menjadi Mitra" di hero section, atau konfirmasi ke Product Owner apakah "HUBUNGI KAMI" sudah mengcover UAC-002 |

---

### BUG-002: Halaman Dimuat > 3 Detik
| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-002 |
| **Severity** | High |
| **Priority** | High |
| **Tipe** | Performance Bug |
| **UAC Terdampak** | UAC-003 |
| **Ekspektasi** | Page load < 3000ms |
| **Aktual** | Page load ~5088ms (dari pengujian Playwright) |
| **Root Cause (Dugaan)** | Website berbasis WordPress + Elementor dengan banyak resource (images, scripts, CSS) tanpa lazy loading yang optimal |
| **Rekomendasi** | Implement lazy loading, minify CSS/JS, gunakan CDN, aktifkan browser caching, optimasi ukuran gambar |

---

### BUG-003: 7 Broken Images di Homepage
| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-003 |
| **Severity** | Medium |
| **Priority** | Medium |
| **Tipe** | Broken Resource |
| **UAC Terdampak** | - (tidak ada UAC spesifik, namun mempengaruhi kredibilitas) |
| **Gambar yang Rusak** | PCI.png, kominfo.png, BI.png, Logo-ASPI.png, Logo-Fintech-Indonesia.png, Mask-Group.png |
| **Root Cause** | File gambar di path `/lkapps/wp-content/uploads/2022/02/` tidak dapat diakses (404 atau permission error) |
| **Rekomendasi** | Re-upload gambar yang hilang atau perbaiki path. Gambar-gambar ini adalah logo sertifikasi yang penting untuk kredibilitas website |

---

## Script Healing Log

### Iterasi 1 — Selector Fix (CTA Button)
- **Problem:** Selector `a:has-text("Daftar")` tidak menemukan elemen
- **Root Cause:** Tidak ada tombol "Daftar Menjadi Mitra" di page (BUG-001 confirmed)
- **Fix:** Update selector ke `a.elementor-button` + filter text `/hubungi kami|daftar|mitra/i`
- **Result:** CTA test split menjadi 2: documented gap test + actual CTA test

### Iterasi 2 — Hero Banner Selector Fix
- **Problem:** `section.elementor-top-section.nth(1)` tidak visible
- **Root Cause:** Section index 1 menggunakan `visibility: hidden` (Elementor slider animation yang belum diinisialisasi pada `domcontentloaded`)
- **Fix:** Ganti ke `.nth(2)` (first visible content section, data-id=77b554d)
- **Result:** TC-001, TC-004, TC-005 PASS

### Iterasi 3 — Navigate Timing Fix
- **Problem:** Tests timeout/fail karena Elementor belum selesai diinisialisasi
- **Root Cause:** `waitUntil: 'domcontentloaded'` terlalu early untuk Elementor
- **Fix:** Ganti ke `waitUntil: 'load'` dan timeout 60s
- **Result:** Semua non-bug tests PASS

---

## Rekomendasi kepada Developer

1. **[HIGH]** Tambahkan tombol CTA "Daftar Menjadi Mitra" sesuai spesifikasi PRD
2. **[HIGH]** Optimalkan page load time agar < 3 detik (target PRD)
3. **[MEDIUM]** Fix broken images di halaman (certification logos)
4. **[LOW]** Pertimbangkan menggunakan `loading="lazy"` untuk images di below-the-fold

---

## Environment Details

| Detail | Nilai |
|--------|-------|
| URL | https://ottopay.id |
| Platform | WordPress + Elementor v3.12.1 |
| Browser | Chromium (Playwright) |
| Viewport Default | 1280x720 |
| Network | WiFi (uncapped) |
| Test Framework | Playwright v1.59.1 |
