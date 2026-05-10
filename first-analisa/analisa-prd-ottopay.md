# Analisa PRD — OttoPay Homepage
**Tanggal Analisa:** 10 Mei 2026  
**Analis:** Senior QA Analyst  
**Dokumen PRD:** prd/prd.md  

---

## 1. Ringkasan Dokumen

OttoPay membutuhkan sebuah website marketing yang profesional dan responsif sebagai wajah digital perusahaan. Website ini berfungsi sebagai portal informasi terpusat yang menjelaskan layanan pembayaran, POS, dan fitur grosir kepada calon mitra dari segmen UMKM maupun Enterprise.

### Tujuan Utama
- Meningkatkan akuisisi mitra (lead generation)
- Mengedukasi calon mitra tentang produk dan syarat pendaftaran
- Menyediakan ruang publikasi promo dan artikel
- Menyediakan formulir "Hubungi Kami" yang terintegrasi ke sistem email internal

---

## 2. Ruang Lingkup

### Termasuk (In Scope)
| # | Fitur |
|---|-------|
| 1 | Halaman UI/UX responsif untuk desktop dan mobile |
| 2 | Sistem manajemen konten (CMS) untuk blog dan promo |
| 3 | Integrasi formulir "Hubungi Kami" ke sistem email internal |
| 4 | Halaman Home dengan hero banner dan CTA |

### Tidak Termasuk (Out of Scope)
| # | Fitur |
|---|-------|
| 1 | Core system transaksi pembayaran |
| 2 | Dashboard login mitra |
| 3 | Aplikasi mobile OttoPay |

---

## 3. User Story & User Acceptance Criteria

### User Story
> Sebagai **calon pengguna**, saya ingin melihat **ringkasan singkat tentang apa itu OttoPay dan nilai tambahnya** langsung di halaman depan, agar saya **yakin layanan ini sesuai dengan kebutuhan bisnis saya**.

### User Acceptance Criteria (UAC)

| ID UAC | Kriteria | Tipe |
|--------|----------|------|
| UAC-001 | Terdapat hero banner yang menampilkan pesan utama OttoPay | Functional |
| UAC-002 | Terdapat tombol Call-to-Action (CTA) seperti "Daftar Menjadi Mitra" | Functional |
| UAC-003 | Halaman dapat dimuat dalam waktu kurang dari 3 detik | Non-Functional (Performance) |

---

## 4. Feature Analysis dalam Cucumber/Gherkin Format

```gherkin
Feature: OttoPay Homepage
  Sebagai calon pengguna,
  saya ingin melihat ringkasan dan nilai tambah OttoPay di halaman depan,
  agar saya yakin layanan ini sesuai dengan kebutuhan bisnis saya.

  Background:
    Given saya membuka browser
    And saya mengakses halaman utama OttoPay

  # UAC-001: Hero Banner
  Scenario: Menampilkan hero banner dengan pesan utama OttoPay
    When halaman Home berhasil dimuat
    Then saya melihat hero banner yang ditampilkan
    And hero banner berisi pesan utama tentang OttoPay
    And pesan pada hero banner terlihat jelas dan informatif

  # UAC-002: Tombol CTA
  Scenario: Menampilkan tombol Call-to-Action
    When halaman Home berhasil dimuat
    Then saya melihat tombol "Daftar Menjadi Mitra"
    And tombol CTA terlihat menonjol dan mudah diklik
    And tombol CTA bersifat interaktif (dapat diklik)

  Scenario: Mengklik tombol CTA membawa ke halaman pendaftaran
    When saya mengklik tombol "Daftar Menjadi Mitra"
    Then saya diarahkan ke halaman atau form pendaftaran mitra

  # UAC-003: Performance
  Scenario: Halaman dimuat dalam waktu kurang dari 3 detik
    When saya mengakses halaman utama OttoPay
    Then halaman berhasil dimuat dalam waktu kurang dari 3000 milidetik

  # Negative Scenarios
  Scenario: Halaman tetap responsif di perangkat mobile
    Given saya menggunakan perangkat mobile
    When saya mengakses halaman utama OttoPay
    Then hero banner tetap terlihat dengan baik
    And tombol CTA tetap dapat diklik dengan mudah

  Scenario: Halaman tetap responsif di tablet
    Given saya menggunakan perangkat tablet
    When saya mengakses halaman utama OttoPay
    Then konten halaman terdisplay dengan benar
    And tidak ada elemen yang overlapping atau terpotong
```

---

## 5. Identifikasi Risiko & Gap Analisis

| ID | Risiko / Gap | Dampak | Prioritas |
|----|--------------|--------|-----------|
| R-001 | URL website OttoPay tidak disebutkan secara eksplisit di PRD | Medium | High |
| R-002 | Tidak ada definisi teknis "hero banner" (dimensi, konten wajib, dsb.) | Low | Medium |
| R-003 | Kriteria "pesan utama OttoPay" tidak didefinisikan secara spesifik | Medium | High |
| R-004 | Tidak ada acceptance criteria untuk CTA redirect URL yang valid | Medium | Medium |
| R-005 | Performance threshold 3 detik tidak menyebutkan kondisi jaringan (3G/4G/WiFi) | Low | Medium |

---

## 6. Kesimpulan

PRD ini mendefinisikan halaman Home OttoPay dengan 3 User Acceptance Criteria yang jelas dan dapat diuji. Scope sudah cukup terdefinisi, namun beberapa detail teknis (URL website, spesifikasi hero banner, dan kondisi performance test) perlu dikonfirmasi kepada Product Owner sebelum eksekusi pengujian.

**Total UAC:** 3  
**Total Gherkin Scenario:** 6 (4 positive + 2 negative)  
**Siap untuk SIT:** Ya (dengan catatan gap analysis di atas)
