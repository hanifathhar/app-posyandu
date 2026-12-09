# Materi Presentasi & Panduan Bimbingan Teknis
## Saluran Aspirasi dan Pengaduan Aktif Posyandu Tapanuli Selatan

**File PowerPoint:** `Presentasi_Alur_Pengaduan_Posyandu_Tapsel.pptx` (11 Slide, 16:9, dilengkapi *Speaker Notes* dan *screenshot* aplikasi langsung dari `http://100.108.177.13:3007`).

---

## Ringkasan Alur Verifikasi Berjenjang

```text
[Masyarakat / Posyandu]
   │  Submit di /pengaduan (dapat Nomor Pengaduan & Token Pelacakan)
   ▼
[MENUNGGU_VERIFIKASI_DESA] ──(ADMIN_DESA)──► Penanganan Langsung / PERLU_PERBAIKAN / DITOLAK
   │  Keputusan: DISETUJUI
   ▼
[MENUNGGU_VERIFIKASI_KECAMATAN] ──(ADMIN_KECAMATAN)──► Penanganan Langsung / PERLU_PERBAIKAN / DITOLAK
   │  Keputusan: DISETUJUI
   ▼
[MENUNGGU_VERIFIKASI_KABUPATEN] ──(ADMIN_KABUPATEN)──► PERLU_PERBAIKAN / DITOLAK
   │  Keputusan: DISETUJUI + Pilih Dinas/OPD Tujuan (dinasId)
   ▼
[DITERUSKAN_KE_DINAS] ──(ADMIN_DINAS)──► [DITINDAKLANJUTI] ──(Tandai Selesai)──► [SELESAI]
```

---

## Poin Pembahasan Per Slide (Untuk Presenter)

1. **Slide 1 — Cover**: Pengenalan *Saluran Aspirasi dan Pengaduan Aktif Posyandu Tapanuli Selatan* untuk Sosialisasi & Bimtek Admin Desa, Kecamatan, Kabupaten, dan Dinas (6 Bidang SPM, 15 Kecamatan, 248 Desa & Posyandu).
2. **Slide 2 — Latar Belakang & 6 Bidang SPM**: Menjelaskan cakupan Posyandu 6 SPM (Kesehatan, Pendidikan, Sosial, Pekerjaan Umum, Perumahan Rakyat, Trantibum & Linmas) serta tampilan halaman utama portal.
3. **Slide 3 — Arsitektur Alur Berjenjang**: Menjelaskan 5 tahap utama dan 3 jalur pengecualian (`PERLU_PERBAIKAN`, `DITOLAK`, dan `Penanganan Langsung` di tingkat Desa/Kecamatan).
4. **Slide 4 — Tahap 1: Penyampaian Pengaduan Masyarakat (`/pengaduan`)**: Pengisian identitas pelapor, kondisi sosial ekonomi, pemilihan Kecamatan → Desa → Posyandu, Bidang SPM, unggah dokumen pendukung (KTP, KK, SKTM, Lainnya), tanda tangan, serta penyimpanan Nomor Pengaduan & Token Pelacakan.
5. **Slide 5 — Pelacakan Pengaduan Publik (`/pengaduan?tab=lacak`)**: Masyarakat dapat memantau status terkini, linimasa riwayat, catatan verifikasi, dan hasil penyelesaian secara *real-time*.
6. **Slide 6 — Login Petugas & Matriks Kewenangan (RBAC)**: Penjelasan pembatasan wilayah otomatis untuk `ADMIN_DESA` (`desaId`), `ADMIN_KECAMATAN` (`kecamatanId`), `ADMIN_KABUPATEN`, `ADMIN_DINAS` (`dinasId`), dan `SUPERADMIN`.
7. **Slide 7 — Tahap 2: Verifikasi Tingkat Desa (`ADMIN_DESA`)**: Langkah cek berkas, 3 opsi keputusan (`DISETUJUI`, `PERLU_PERBAIKAN`, `DITOLAK`), serta opsi *Penanganan Langsung* di tingkat Desa.
8. **Slide 8 — Tahap 3: Verifikasi Tingkat Kecamatan (`ADMIN_KECAMATAN`)**: Validasi lanjutan lintas desa dalam kecamatan, opsi eskalasi ke Kabupaten, penanganan langsung tingkat Kecamatan, serta fitur *Batal Verifikasi*.
9. **Slide 9 — Tahap 4: Verifikasi Tingkat Kabupaten (`ADMIN_KABUPATEN`)**: Validasi akhir tingkat Kabupaten dan kewajiban menunjuk Dinas/OPD teknis tujuan (`dinasId`) saat menyetujui, serta pemisahan tugas (*segregation of duties*) dengan Admin Dinas.
10. **Slide 10 — Tahap 5: Tindak Lanjut Dinas/OPD (`ADMIN_DINAS`)**: Penggunaan 5 jenis tindak lanjut (`VERIFIKASI_DATA`, `EDUKASI`, `KUNJUNGAN_RUMAH`, `PELAPORAN_PEMERINTAH_DESA`, `TINDAKAN_LAINNYA`), status bertahap `DITINDAKLANJUTI`, hingga penutupan kasus `SELESAI`.
11. **Slide 11 — Ringkasan Status & Checklist Bimtek**: Tabel referensi seluruh kode `StatusPengaduan` serta checklist kesiapan praktik langsung di `http://100.108.177.13:3007`.
