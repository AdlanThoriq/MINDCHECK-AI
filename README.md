# 🧠 MindCheck AI

> **Sistem Pakar Deteksi Dini Gejala Burnout pada Mahasiswa Berbasis Web**  
> Menggunakan metode *Forward Chaining* dan *Certainty Factor*

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-AI-4285F4?style=for-the-badge&logo=google)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 📖 Tentang Proyek

**MindCheck AI** adalah aplikasi web untuk membantu mahasiswa mengenali indikasi *burnout* akademik secara lebih dini melalui kuesioner terstruktur, penalaran berbasis aturan (*Forward Chaining* dan *Certainty Factor*), serta asisten tanya jawab interaktif (**MindAssist AI**).

> ⚠️ **Catatan:** Aplikasi ini bersifat edukatif dan skrining awal, **bukan** pengganti diagnosis medis atau konsultasi profesional.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 🔐 **Autentikasi & Akun Tersimpan** | Pendaftaran akun (`/register`), login (`/login`), dan opsi **Ingat saya di perangkat ini** agar akun tersimpan di daftar akun cepat. |
| 📝 **Skrining Burnout Akademik** | Kuesioner terstruktur 18 butir (`/consent` → `/kuesioner`) yang mengukur kelelahan emosional, sinisme, dan efikasi akademik. |
| 🧩 **Mesin Inferensi Pakar** | `lib/inferenceEngine.ts` dan `lib/knowledgeBase.ts` memproses jawaban menggunakan *Forward Chaining* + *Certainty Factor* beserta penjelasan aturan yang terpicu. |
| 📊 **Dashboard, Hasil & Riwayat** | Ringkasan kondisi, riwayat skrining (`/riwayat`), hasil detail (`/hasil`), profil (`/profile`), dan halaman bantuan (`/bantuan`). |
| 🤖 **MindAssist AI** | Chatbot interaktif (`/chatbot`, `/api/chat`) bertenaga Google Gemini untuk tanya jawab seputar gejala burnout dan tips penanganannya. |
| 🚨 **Safety Guard (Red Flag)** | Deteksi tanda bahaya yang langsung menghentikan klasifikasi dan mengarahkan pengguna ke layanan bantuan / WhatsApp konselor. |

---

## 🛠️ Teknologi yang Digunakan

- **Framework:** Next.js 16 (App Router) & React 19
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS v4
- **Ikon:** Lucide React
- **AI SDK:** `ai`, `@ai-sdk/react`, `@ai-sdk/google`, `@ai-sdk/openai`
- **State & Sesi:** React Hooks + `localStorage`

---

## 📁 Struktur Direktori

```text
mindcheck-ai/
├── app/
│   ├── api/chat/        # Endpoint API chatbot MindAssist AI
│   ├── bantuan/         # Halaman informasi bantuan
│   ├── chatbot/         # Halaman asisten interaktif MindAssist AI
│   ├── consent/         # Halaman persetujuan sebelum skrining
│   ├── dashboard/       # Halaman utama pengguna setelah login
│   ├── hasil/           # Halaman hasil & penjelasan skrining
│   ├── kuesioner/       # Halaman pengisian kuesioner
│   ├── login/           # Halaman masuk akun
│   ├── profile/         # Halaman profil pengguna
│   ├── register/        # Halaman pendaftaran akun
│   ├── riwayat/         # Halaman riwayat skrining
│   ├── layout.tsx       # Root layout & metadata aplikasi
│   └── page.tsx         # Landing page
├── components/          # Komponen UI reusable
├── docs/                # Dokumentasi proyek
├── lib/
│   ├── auth.ts          # Manajemen autentikasi lokal (localStorage)
│   ├── inferenceEngine.ts
│   └── knowledgeBase.ts
└── public/              # Aset statis
```

---

## Cara Menjalankan Proyek

1. **Install dependencies** (jika belum terpasang):
   ```bash
   npm install
   ```

2. **Jalankan server development:**
   ```bash
   npm run dev
   ```

3. Buka browser dan akses [http://localhost:3000](http://localhost:3000).

4. **Perintah lainnya:**
   ```bash
   npm run build   # Build aplikasi untuk produksi
   npm run start   # Jalankan hasil build produksi
   npm run lint    # Cek kualitas kode dengan ESLint
   ```

---

## Konteks Proyek

Proyek Mata Kuliah Kecerdasan Buatan — Universitas Bhayangkara Jakarta Raya (2026).
