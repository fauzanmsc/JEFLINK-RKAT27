/* ============================================================================
   DATA DIVISI & LINK DOKUMEN — JEF GROUP RKAT 2027
   ============================================================================
   File ini KHUSUS untuk mengatur daftar divisi dan tautan dokumen Google Drive.

   PETUNJUK SINGKAT:
   1. Tempel link Google Slides / Sheets / Drive / Lark (wajib diawali https://)
      di antara tanda kutip ''.
   2. Jika link belum tersedia, biarkan kosong '' (otomatis tampil "Belum ada").
   3. Field opsional: tambahkan `pic: 'Nama'` atau `schedule: 'Hari 1 · 09:00'`
      di dalam objek divisi jika ingin menampilkan info PIC / jadwal presentasi.
   4. Pilihan `icon`: 'people' | 'box' | 'chart' | 'megaphone' | 'briefcase' | 'sparkles' | 'layers' | 'file'
   5. Untuk menambah divisi baru, salin TEMPLATE di bagian bawah file ini.
   ============================================================================ */

// ============================================================================
// [SECTION 0] KARTU KHUSUS — DOKUMEN MASTER & REFERENSI UTAMA RKAT
// ============================================================================
const masterLinks = [
  {
    id: 'master-rkat-2026',
    code: 'MASTER 26',
    badge: 'MASTER CONSOLIDATION',
    platform: 'Google Sheets',
    icon: 'sheets',
    cta: 'Buka Master Sheet',
    title: 'SHEET MASTER RKAT 2026',
    desc: 'Dokumen induk rekapitulasi, monitoring realisasi, & konsolidasi RKAT 2026 seluruh divisi JEF Group.',
    url: 'https://docs.google.com/spreadsheets/d/1xPBl9DH6xQY7wsXV4GS6O4yy6vCwCjSiZ2MAhxKfb1M',
  },
  {
    id: 'outline-pleno-3-2027',
    code: 'PLENO III',
    badge: 'OUTLINE PLENO III',
    platform: 'Lark Sheets',
    icon: 'lark',
    cta: 'Buka Outline Materi',
    title: 'OUTLINE MATERI - PLENO III - RKAT 2027',
    desc: 'Outline susunan materi dan panduan pembahasan Pleno III RKAT 2027 seluruh divisi.',
    url: 'https://ajpy10xgog0t.jp.larksuite.com/sheets/BnC2sQRyDhuBkotAynCjMkxXpYb',
  },
  {
    id: 'master-cross-division-2027',
    code: 'CROSS DIV',
    badge: 'CROSS DIVISION',
    platform: 'Google Sheets',
    icon: 'sheets',
    cta: 'Buka Master Sheet',
    title: 'MASTER SHEET - CROSS DIVISION - RKAT 2027',
    desc: 'Dokumen induk sinkronisasi dan kolaborasi program lintas divisi RKAT 2027.',
    url: 'https://docs.google.com/spreadsheets/d/1PPU59m54Qk4xoWYbf5lKWSutraMfeZ1He99L9Ilr_1E',
  },
  {
    id: 'folder-drive-rkat-2027',
    code: 'DRIVE 27',
    badge: 'MASTER REPOSITORY',
    platform: 'Google Drive',
    icon: 'folder',
    cta: 'Buka Folder Drive',
    title: 'FOLDER DRIVE RKAT 2027',
    desc: 'Folder induk Google Drive penyimpanan seluruh materi, file, dan referensi RKAT 2027.',
    url: 'https://drive.google.com/drive/u/0/folders/1wTO9iYzFVv9MVCHoZQiKjY_VVRmHQjrJ',
  },
];

// ============================================================================
// [SECTION 1] DAFTAR DIVISI & TAUTAN DOKUMEN
// ============================================================================
const divisions = [

  // --------------------------------------------------------------------------
  // DIVISI 1: Divisi Agency (AGC)
  // --------------------------------------------------------------------------
  {
    id: 'agency',
    code: 'AGC',
    name: 'Divisi Agency',
    icon: 'megaphone',
    color: '#efe2be',      // Gold
    ink: '#8a6511',
    tint: '#f9f3e3',
    progress: '#c69727',

    // Link Folder Master Drive Divisi
    masterDrive: 'https://drive.google.com/drive/folders/11xQqRcS2cVpVumY-vBeXmhR2VKQVfytl?usp=drive_link',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck: 'https://docs.google.com/presentation/d/1a83uLQTUEvydFvR7U7aGSA7Mnuk9ygRrH63EOm6unuI',
      sheet: 'https://docs.google.com/spreadsheets/d/1xfs0iZn1n6aNM0oMvgQMEhdRr66tLFynEGjOdmw1PD8',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck: 'https://docs.google.com/presentation/d/1HCpo9kHxbDOmadcWRomDaC4paaK7H2lHvhCxAWVnlAA',
      sheet: 'https://rr4tbh7qty.sg.larksuite.com/wiki/RuUNwtQtOiuNMakT5gDlAXJNgdg',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 2: Divisi BDC (BDC)
  // --------------------------------------------------------------------------
  {
    id: 'bdc',
    code: 'BDC',
    name: 'Divisi BDC',
    icon: 'briefcase',
    color: '#d6e8fb',      // Biru
    ink: '#1e5fa8',
    tint: '#eef6fe',
    progress: '#3b82d6',

    // Link Folder Master Drive Divisi
    masterDrive: 'https://drive.google.com/drive/folders/1yDPUPCKxcZ-kIovr9_NFvGntr1Rm1zga?usp=drive_link',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck: 'https://docs.google.com/presentation/d/1XAbi1sHRSmQtRSF-bu3VLPGNOWSnp_IYqVISLX7yZrM',
      sheet: 'https://docs.google.com/spreadsheets/d/1L-KrQNeZg_LQA1UMcMUtLiY8UK0rLmBVgOqcPxJ-apQ',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck: 'https://docs.google.com/presentation/d/1L1L9QQFpxeIcDeBiwpeOX3HENs4EfpcySXWRp7Mr4Cg',
      sheet: 'https://sus4sb24iimx.sg.larksuite.com/sheets/Ke8hsxE54hL5mWtwXxVl7fsYg9g',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 3: Human Capital (HCP)
  // --------------------------------------------------------------------------
  {
    id: 'hcp',
    code: 'HCP',
    name: 'Human Capital',
    icon: 'people',
    color: '#fbdce9',      // Pink
    ink: '#b8326a',
    tint: '#fef0f6',
    progress: '#e0528c',

    // Link Folder Master Drive Divisi
    masterDrive: 'https://drive.google.com/drive/folders/1UiowSV54QrNzGdCb90KZTk8jt6oZ0dlr?usp=drive_link',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck: 'https://docs.google.com/presentation/d/150-EicR2UQnCNc4QFpUv4y3Am074ZsGRtFiXbr5FuQw',
      sheet: 'https://docs.google.com/spreadsheets/d/13W78Buvb5f0ipO8BheyT984GGSNzLq8zDfYH-EoN8D0',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck: 'https://docs.google.com/presentation/d/1ivU5S8fGlWoUFoNrybomEDFKwdWyCPPOrDIURfs1Dos',
      sheet: 'https://docs.google.com/spreadsheets/d/1dampzbgPNKfCVgojncxVdFOAnoVhkaAGAJ1zknNtSVY',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 4: Finance (FIN)
  // --------------------------------------------------------------------------
  {
    id: 'finance',
    code: 'FIN',
    name: 'Finance',
    icon: 'chart',
    color: '#d7f0df',      // Hijau
    ink: '#1f7a45',
    tint: '#edf9f1',
    progress: '#359e60',

    // Link Folder Master Drive Divisi
    masterDrive: 'https://drive.google.com/drive/folders/1UG-5gln7oEobmeG9kr7mQpRO2c5xim-g?usp=drive_link',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck: 'https://docs.google.com/presentation/d/1Nv_gr5GI4GT2GojfLul8vXBinr8Bg0ieLzcwu1-Wh68',
      sheet: 'https://docs.google.com/spreadsheets/d/1v_H1yEHqERmTlO5-xgXwf2CQ0wZQB0thEPvI8c2U-00',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck: 'https://docs.google.com/presentation/d/12Pp0aLQ7PfbXtUt2TFazgzwvMzt9YVZKNMOJca1Ch3A',
      sheet: 'https://docs.google.com/spreadsheets/d/1Jwa0mSJkmCAdlBkCM-oWJu3O_4zOC75LOB2ZjngGg4U',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 5: Purchasing & General Affair (PGA)
  // --------------------------------------------------------------------------
  {
    id: 'pga',
    code: 'PGA',
    name: 'Purchasing & General Affair',
    icon: 'box',
    color: '#e7dcfb',      // Ungu
    ink: '#6334b0',
    tint: '#f4effe',
    progress: '#8454d6',

    // Link Folder Master Drive Divisi
    masterDrive: 'https://drive.google.com/drive/folders/1yr1776wsgIMF0jvDQvEx2fu1x3tzWYio?usp=drive_link',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck: 'https://docs.google.com/presentation/d/16L-f-h3Q1V8ZZ8cVu2oWb0ENdAXwDvLe_z33IdBYUc4',
      sheet: 'https://docs.google.com/spreadsheets/d/1kh3tpOSES_xBxtlzP3Fr_4o2lsd9maBER5a_lt8m2XU',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck: 'https://docs.google.com/presentation/d/1RkTnJUAVmvrevvDAegVR22_6VT2NuF9OUnbHz8Pz-x4',
      sheet: 'https://docs.google.com/spreadsheets/d/1E_NvlIRNRrNE6nf1KZmuq1rffuDJB1pXU5jtUepWt9k',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 6: FAMES AGENCY (FAMES)
  // --------------------------------------------------------------------------
  {
    id: 'fames-agency',
    code: 'FAMES',
    name: 'FAMES AGENCY',
    icon: 'sparkles',
    color: '#fef3b8',      // Kuning
    ink: '#997800',
    tint: '#fffbe5',
    progress: '#e5be00',

    // Link Folder Master Drive Divisi
    masterDrive: 'https://drive.google.com/drive/folders/1uyEgt5qWwD14LTp7cuC8kXJ7jx5TT17d?usp=drive_link',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck: 'https://docs.google.com/presentation/d/19sL5iHAdRGdHsK-gK6rcFVh79I5C6f_ljIXZyp5yDOU',
      sheet: 'https://docs.google.com/spreadsheets/d/1xfs0iZn1n6aNM0oMvgQMEhdRr66tLFynEGjOdmw1PD8/edit?gid=1112627774#gid=1112627774',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck: 'https://docs.google.com/presentation/d/1HSgd8WcOHtUN3UkP0ZAk3C8Ra0dq9hj4WMqJMddU1Q8',
      sheet: 'https://pus3unqtcg8l.sg.larksuite.com/wiki/I3pXwUhA5iUx3FkHt92lx9I6gMf?sheet=799f96',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 7: TEMA AGENCY (TEMA)
  // --------------------------------------------------------------------------
  {
    id: 'tema-agency',
    code: 'TEMA',
    name: 'TEMA AGENCY',
    icon: 'layers',
    color: '#fde0c8',      // Orange
    ink: '#c24d0e',
    tint: '#fff2e8',
    progress: '#ee6c24',

    // Link Folder Master Drive Divisi
    masterDrive: 'https://drive.google.com/drive/folders/1tgID1XghcUc01h4E8bk2jpGwTIeMOdUp',

    // Catatan: TEMA AGENCY tidak memiliki section Annual Report RKAT 2026

    // 01. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck: 'https://docs.google.com/presentation/d/1jA_KPVKLCFe0yCRSsWrhytWjRPYMGRefeZk-u5Wq4zA',
      sheet: 'https://docs.google.com/spreadsheets/d/1ONwlUZo7APA5J4edmZ98AfAkBEtJ5Yu6GASBGSx7M14',
    },
  },

  // --------------------------------------------------------------------------
  // TEMPLATE TAMBAH DIVISI BARU
  // (Salin blok di bawah ini, lalu hapus tanda /* dan */ untuk mengaktifkan)
  // --------------------------------------------------------------------------
  /*
  {
    id: 'nama-unik-divisi',
    code: 'KODE',
    name: 'Nama Lengkap Divisi',
    icon: 'file',         // Pilihan: 'people' | 'box' | 'chart' | 'megaphone' | 'briefcase' | 'sparkles' | 'layers' | 'file'
    color: '#e5e7eb',     // Warna latar kotak ikon
    ink: '#374151',       // Warna garis ikon
    tint: '#f3f4f6',      // Warna gradien header kartu
    progress: '#6b7280',  // Warna progress bar
    pic: '',              // Opsional: mis. 'Nama PIC'
    schedule: '',         // Opsional: mis. 'Hari 1 · 09:00'

    // Link Folder Master Drive Divisi
    masterDrive: '',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck:  '',
      sheet: '',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck:  '',
      sheet: '',
    },
  },
  */
];

// ============================================================================
// [SECTION 2] KONFIGURASI KATEGORI MATERI (REPORT & PLAN)
// ============================================================================
const sections = [
  {
    id: 'report',
    number: '01',
    name: 'ANNUAL REPORT RKAT 2026',
    desc: 'Laporan realisasi',
    sheet: 'Sheet Monitoring Proker',
  },
  {
    id: 'plan',
    number: '02',
    name: 'ANNUAL PLAN RKAT 2027',
    desc: 'Rencana kerja & anggaran',
    sheet: 'Sheet Framework Plan Proker',
  },
];
