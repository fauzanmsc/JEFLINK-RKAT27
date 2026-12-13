/* ============================================================================
   DATA DIVISI & LINK DOKUMEN — JEF GROUP RKAT 2027
   ============================================================================
   File ini KHUSUS untuk mengatur daftar divisi dan tautan dokumen Google Drive.

   PETUNJUK SINGKAT:
   1. Tempel link Google Slides / Sheets / Drive (wajib diawali https://)
      di antara tanda kutip ''.
   2. Jika link belum tersedia, biarkan kosong '' (otomatis tampil "Belum ada").
   3. Pilihan `icon`: 'people' | 'box' | 'chart' | 'file'
   4. Untuk menambah divisi baru, salin TEMPLATE di bagian bawah file ini.
   ============================================================================ */

// ============================================================================
// [SECTION 1] DAFTAR DIVISI & TAUTAN DOKUMEN
// ============================================================================
const divisions = [

  // --------------------------------------------------------------------------
  // DIVISI 1: Human Capital (HCP)
  // --------------------------------------------------------------------------
  {
    id: 'hcp',
    code: 'HCP',
    name: 'Human Capital',
    icon: 'people',
    color: '#dce9f7',
    ink: '#32577b',
    tint: '#eff5fc',
    progress: '#648ab0',

    // Link Folder Master Drive Divisi
    masterDrive: '',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck:  'https://docs.google.com/presentation/d/150-EicR2UQnCNc4QFpUv4y3Am074ZsGRtFiXbr5FuQw',
      sheet: 'https://docs.google.com/spreadsheets/d/13W78Buvb5f0ipO8BheyT984GGSNzLq8zDfYH-EoN8D0',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck:  'https://docs.google.com/presentation/d/1ivU5S8fGlWoUFoNrybomEDFKwdWyCPPOrDIURfs1Dos',
      sheet: 'https://docs.google.com/spreadsheets/d/1dampzbgPNKfCVgojncxVdFOAnoVhkaAGAJ1zknNtSVY',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 2: Purchasing & General Affair (PGA)
  // --------------------------------------------------------------------------
  {
    id: 'pga',
    code: 'PGA',
    name: 'Purchasing & General Affair',
    icon: 'box',
    color: '#f8e5ce',
    ink: '#9c5c20',
    tint: '#fcf4e8',
    progress: '#c88d48',

    // Link Folder Master Drive Divisi
    masterDrive: '',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck:  'https://docs.google.com/presentation/d/16L-f-h3Q1V8ZZ8cVu2oWb0ENdAXwDvLe_z33IdBYUc4',
      sheet: 'https://docs.google.com/spreadsheets/d/1kh3tpOSES_xBxtlzP3Fr_4o2lsd9maBER5a_lt8m2XU',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck:  'https://docs.google.com/presentation/d/1Vfe1K0k4BCCP4hwHhBK3sknybUh0a1MQ075aWUyiLCg',
      sheet: 'https://docs.google.com/spreadsheets/d/1E_NvlIRNRrNE6nf1KZmuq1rffuDJB1pXU5jtUepWt9k',
    },
  },

  // --------------------------------------------------------------------------
  // DIVISI 3: Finance (FIN)
  // --------------------------------------------------------------------------
  {
    id: 'finance',
    code: 'FIN',
    name: 'Finance',
    icon: 'chart',
    color: '#dcebdc',
    ink: '#3c754c',
    tint: '#eef7ee',
    progress: '#5b9467',

    // Link Folder Master Drive Divisi
    masterDrive: '',

    // 01. Annual Report RKAT 2026 (Laporan Realisasi)
    report: {
      deck:  '',
      sheet: '',
    },

    // 02. Annual Plan RKAT 2027 (Rencana Kerja & Anggaran)
    plan: {
      deck:  'https://docs.google.com/presentation/d/12Pp0aLQ7PfbXtUt2TFazgzwvMzt9YVZKNMOJca1Ch3A',
      sheet: '',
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
    icon: 'file',         // Pilihan: 'people' | 'box' | 'chart' | 'file'
    color: '#e5e7eb',     // Warna latar kotak ikon
    ink: '#374151',       // Warna garis ikon
    tint: '#f3f4f6',      // Warna gradien header kartu
    progress: '#6b7280',  // Warna progress bar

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
