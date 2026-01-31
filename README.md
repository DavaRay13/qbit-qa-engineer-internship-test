# QA Automation Engineering Assessment - Qbit

Project ini merupakan hasil pengerjaan Technical Test untuk posisi **QA Automation Engineer Intern** di Qbit. Pengujian dilakukan menggunakan framework **Playwright** dengan bahasa pemrograman **TypeScript** dan menerapkan desain pola **Page Object Model (POM)** untuk memastikan kode yang bersih dan mudah dipelihara.

## 👤 Informasi Kandidat
- **Nama:** Muhamad Dava Rayhan
- **NIM:** 231011402488
- **Instansi:** Universitas Pamulang
- **Dokumentasi Test Case:** [KLIK DI SINI UNTUK LIHAT GOOGLE SHEETS](https://docs.google.com/spreadsheets/d/1swSVjSIEn9GCKPXH9cE7Z6T438kiJPWUv-HZiMhwImc/edit?usp=sharing)

## 🚀 Cakupan Pengujian

### 1. Task 2: Live Testing (Borobudur Marathon)
- **Environment:** Production (`https://borobudurmarathon.com/`)
- **Fokus:** Validasi alur pendaftaran dan navigasi utama.
- **Highlight:** Ditemukan **1 Critical Bug** pada halaman Sign-In (Form tidak muncul/stuck pada logo). Laporan bug lengkap tersedia di tab "BUG REPORT" pada link dokumentasi di atas.

### 2. Task 3: POS System Logic
- **Fokus:** Pengujian logika bisnis dan algoritma pembayaran.
- **Skenario:** Validasi *Split Payment* (40:60) dan kalkulasi diskon otomatis.
- **Pendekatan:** Menggunakan *Mock Data* untuk merepresentasikan alur kerja sistem kasir.

## 🛠️ Tech Stack & Struktur Project
- **Framework:** Playwright
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)

```text
├── pages/              # Kumpulan elemen dan aksi per halaman (POM)
├── tests/              # Kumpulan skrip pengujian (Spec files)
├── playwright.config.ts # Konfigurasi global Playwright
└── README.md           # Dokumentasi utama
```

## ⚙️ Cara Menjalankan Test
Pastikan Anda sudah menginstal Node.js di perangkat Anda.

### Clone Repositori: 
```
git clone [https://github.com/DavaRay13/qbit-qa-engineer-internship-test](https://github.com/DavaRay13/qbit-qa-engineer-internship-test.git)
cd qbit-qa-engineer-internship-test
``` 
### Instal Dependensi:
```
npm install
```
### Instal Browser Playwright:
```
npx playwright install chromium
```
### Jalankan Pengujian:
```
npx playwright test
```
