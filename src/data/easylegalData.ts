import {
  ArticleItem,
  FAQItem,
  OfficeLocation,
  PTPackage,
  ServiceCarouselItem,
  TeamMember,
} from '../types';

export const BRAND_IMAGES = {
  logoColor:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBs2oJW9IGrXmUu--ScFS7drYa11eA0p1p_gMlZUa76CN3bH-SW9WLOXvDMiir5QUxVbhgdmKW3mstmHLBfCPmUJOnPUJ0igcgPyO6NXcEN7lLpb-d1c9o6auGV0LLWb-5H3md5Qv7WcbhTFc922HSNLfYgFLg2TbS9kZXlMbd3v0stcnPwOzouGIm99zoAlHSeNppvfDVAmxDPD2hzRDuFxecjwR5Iy6DOANLNSVc_CphsEaF7Zv5E',
  logoWhite:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC_lZzwMZEB1eBdIX9GPrgCPAbrFZRuf75GjJMWyHZnmvocNpusjU8wF8fCAkMgX2vHKIfpHMTpb720q08RKiXIkzN1vj5HIPJgCvMNmAQzQTpVssHP-wckYvWJPPWWi3PKs1T_r6V6KZZjxMbIpGJJa5mcN8AuRcz8RgtGnW6pbxsjAsa0YUzL8VLRgmdZABeDlwelcbRyluQw77CIcVo7ydCYM-9DVMYGE06VV4IFFxuAMSnBA3BW',
  accreditationHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBFpC0ZfOJeJI_MzVCEdJM-gAwhsgAbzrD2XVa9xdBL2y5ihmHPM8Z-NIrsRDExdtqESHOaCM7UOXJcXO5DqG_D3SYw6iKKWCbjxPrPS8q095BVqxf0jpVbIFt9p46Xn2r4UIIuAPr4melA6P8zm7brtYq2cZIgaiXETPR3ATb_u9_hFpjUBRq-3G4iRD-ybEnYa9iHRgyadcdrJoNwaMarX1gUEQVtXdtK4Q25tB8AbClnIdLDOwIn',
  accreditationFooter:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCa7RrUCy0HDgwn76dh7sRuGSPvzolIzdlJmFPy2leWo68-GCMuPDJB0Bf7H7jiHazxNmPAEkRlkoNc4wgemzeJangjko2znHlDZYBlDxY6IM-GJwulg-phDuvdZ8n2uQNUbwnRt4RQiRNcGeU3oPahA8MINphJ_SQqSHSoVUfAhIcQSQSU1f-DH7R6mjoaqGLwqBpEKdXV06QpOEXGj9F-is5tCV-EYB-ZtamMC7cBbAMiShCYtCMU',
  heroPtBuilding:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAaLjSA2RJfJa4429BPu1TZzqPErfY-bEk7j-nL8StyUZBBuTost6G2kisID4B5R70MY4Q1OsIoxNQOLfPsqs6XJTiuAfauAM-2LBgz70DVmPXZardQAoOwZk-HddM0R1nYCPQ2RpqLeDMlxoEWwKU7OY8a65PtJubdjPWaB1x1CtZD3ylNMLxefU-KqLfH46p7ZaHjH1fD7lqLc-X0UZks1ETu6hs_radMe863I_TunThL_p0Zudee',
  heroCorporateTeam:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC-DAtDVbCHi4L4N6t52x_08PvkowwapALRlFXYwsoTr6hGr3475qJmE3NSvlRm-x43EexAKtl8C0XvYdjsQRKy8N78Ac44TI_VEWGetaiOCXhFLFn35ikzqvtVjKDBSqgr9Q-q8KS8sPD7SgsNPze_zdqxmu8DFMiluiayqYni0Fu5MJzfxZAmEkY3DAJzEm4dsqJNglM_suGhBPyb19LLt2dEB9BdhcAPow4XDWVhwc_0WoQEr4ty',
  bundlingBuilding:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCkeSxQOhmxZP5rO6hvMfHB7Oiw4-jUW0PqfK8WgxGdgEQ3h9VHOakIj_FIZexTagQDDSKPXxgVSt1yue3EcCRFGTCGQOteMOMADsd_4CmYuP_DJHIGY6ICXGqBY0GRacEKxPf11uZmUpQhQZvvbzwel3S0kfS_vZkP4NhYMM-_-5rP1FN2f2u7SYZMKNpjVlMip9AvjgekWjPR9LjvoOgqp1YQ90uVd_5IKMW8XvfJCZ6XCm9KGQJi',
  aboutProfileTeam:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDVeh6CTzw-W5YuzqxkB9xG7fJ437kKaDT45gCCZ7o0_Ybx2l9_Nttlf1EJB5OucScEaQkAEuDY_zlOXQEPDs-EhTHpkSpgQxM7soafjLcOV7ZB-J7FkuF8aXNUgLzNQUyEuqzXYOA3p58q9z8PCeYcUCuLjyYXtc8c2g3pt6Q66k4d8qePxhso0wJrWNEzHjAXhJEesmdGiq-YU2Y5pa2zXlzEbPwOoJDUBCltfWQ5mWa8FnP5R9WI',
  aboutVideoNotaris:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCfimpOTwd2dXr3pHd_zoYnEHQ9BeQBB8e60UTBpFzW3WSKVpYBRzrek6cy8NjEMvk-abBNE6Mjb_Z9m5bLdZwlN10IIBbnZv6mLjjsPt2Qjywf4Npj7LTNMN-wbzTQTNXsbMJ4lXvYxef9DYHSo9KKzPc4cJCTEM4p5GDGOuJiXMbvexPYgfGc5btY4IjpOLPaXuwIkvue5rGblmY8Kn-WuA1hhUz-zHbTC8KZVq3AWd7Nvr99zSTr',
  customerSuccess:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDvSLqBiDwGeUutr1Q8t0DSN4Mx51_q2u4gULU_QnJvcB7qu9i0f90pfEo7RxFPlITJYN-YAGgppn_K8TokiDdSUvZqllsm6MZcvD4WXSURpMkNlZErH_tL7iZ6HGmxwaEx4xUjR3HHMW0MDGUmn9OBzLJSnlVH7OTfBtpuVTrl_6CaTcpOw6U6HbooYTGfMpWnfXr8OaBTAIu90wKzN1W_zVfNBhp0Q7skL61NmUu0ERxiRaSfX7cY',
};

export const ECOSYSTEM_UNITS = [
  {
    name: 'EasyTax',
    desc: 'Layanan perpajakan & kepatuhan pajak bisnis',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0K0vGnDZgakLq48kIvjqS4Ohwq-nyXoXVtEhtkSl0kc9J4KyHw6ah8aSc9tP0N6Ir1k32r3TmqSp3_KVvs1bmqTxXLEgSGVA-bhGhivTjLrPQgSMBH2oFvqBywYaUvE817gUl_FKs1TH26V9-9oPfTPaJ2-4OTRqHEQEc34VjH_HADe_Nvctck6rgn9xpYj4xKTAsNmwVQiPIjuaFWLO3tc6r4dvz-SqmZuNUcWo7A2QUrDnGnQ6L',
    target: 'layanan',
  },
  {
    name: 'EasyOffice',
    desc: 'Virtual office & ruang kerja representatif',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBS0k1HGZYBU5c2RAGz9DV24kiusIa25QFd6cBwkXkYF754peQRiEnCmmaro_TpeCdPHoZLVaMvR5VxY_HuyFX6iZjHwGPqd20OJcRl8WEjHHWVu68SOoWEBKFvIF5bHxDwHKMIgZ71uvj4JM6dGiEhVh0TAedWtGmSSRrbDytCzZzqEh_4MFOJRmurk4qBYm92XKyC0Bs-FqRxQvbf5LEgIKsQkQygeBtSEVmlyot_7eljN2xHqDq7',
    target: 'virtual-office',
  },
  {
    name: 'EasyAccounting',
    desc: 'Pembukuan & laporan keuangan perusahaan',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcv7ZXzlJeMDjYlczZboWAc_3ZbkblVf36YyUpfzG1-_Vu6yfTj6cvwqHsCQ1Dk1TgjC8IXkJe9_X3cPcb2jv0lrQFd3t52e7bjBdh_6VWAsiDaFrl1YhQHFZoDDZ_Nzp10Rqodk9QXyQ2cmAUlsQ1Tf1fCNI8f6AqBkamNKKnvqDileLs-FUQTfcJNfGxroty30L5vvAKFx-jW_3nEheNsP2y6FPL2DcEtt9APBafuSkAn3V28F0e',
    target: 'layanan',
  },
  {
    name: 'EasyPress',
    desc: 'Publikasi media & siaran pers resmi',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgCbdTzm_y-QZkEhY1jnLTHsHedDhNkr6w2GuZzF6bornCSSZAYJSW4WjnL6dYwinTSw7sGZP7TSTRcs2xHqChvoWGkUTyAbXszYCT1Z7_gMrjBgmPftkMHfYtO5FmW9i1Y80pZ-nH4I9lWmMQYMILBb5RhvL1EBN3QI6yk52aP3K_ox5QYvEOWtS8EiSTZgXl_ulOaCrJWfPTD8OgX80TwH5trPs4EIKW_nmzgPX0QQG0dWl4Vd_',
    target: 'layanan',
  },
  {
    name: 'EasyISO',
    desc: 'Konsultasi & sertifikasi standar mutu ISO',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbgpOSW-gJyCcgkf0wov5uCiOlZJRmRs0nUpdB8nySOtxS7eVnkC1rP4GZXFWUD76o0URn1pBnx0weEd9Pyx7XQIjTEAOl9fx87zciRCa_r8Jp6r9SBh7y_GmACfcAbwGrhFfvPhlp66KpXxMJU97JrCB4q1R85VJlIjU5kJxT0oUeohxvzfcMyHQmfv1CdKhg_g-kGBGaytUVlZXzE1tw8MwWGTXSf8_4HEnBKbM61zAch2YH62E-',
    target: 'layanan',
  },
  {
    name: 'EasyBranding',
    desc: 'Identitas visual & strategi branding usaha',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2meh8cwFE0Cjh3Quc6thkVt0yzEckCkdAAMA-dQCUeUQsaNrtVJ53iU5KqHpViNYNMqzZl4P7PcUzapwEkiDMWEnsxXXCxNmG4o6SPRtsjXN-RjsW1IQqfKg8X96znBZw_rdJwi7reZTKX5ufzVZ7Eyod000dKdszGCA-jClxvV9wnTUc47bpMdMxaLNcEEQjxqYjObNwHhC81GYz2DQQ_4VuhEuytQVSfCbR72Yj1X_QPjYPpTeZ',
    target: 'layanan',
  },
];

export const SERVICES_CAROUSEL: ServiceCarouselItem[] = [
  {
    id: 'pendirian-legalitas',
    category: 'Badan Usaha',
    title: 'Pendirian Legalitas',
    description:
      'Pendirian PT, CV, Yayasan, PMA, dan izin dasar perusahaan resmi terdaftar Kemenkumham.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA_rhAEU2d23FUhSeuD-Pa4kn1jv4yoXvvIZtJbNebhZQz-f_4vtTPsYCcDZ3kBImlBAA1AAw2lRAJBmsEGUF8hUTkw1HJY0iPTWWF13ZvhpU76QtFfuDz-_zCG9M2ZB2BpRMh0wHNUwx9Tv-FChaLRc4MxHQ5SoGXOPV8kH4AEQ_RlnCG9iUaRUdQGyzB4Udx6e-sebPlrHo13kMToKSG3hLEmQNcEw3Kn6jv4MyuU',
    ctaText: 'Konsultasi Layanan',
    serviceValue: 'PT-Standar',
  },
  {
    id: 'daftar-merek',
    category: 'Hak Kekayaan Intelektual',
    title: 'Daftar Merek & HKI',
    description:
      'Perlindungan HKI, hak paten, hak cipta, dan pendaftaran merek dagang resmi DJKI anti-tolak.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDKUPZtXDzhunZHK1njXKHFsmoERyhrArISyotmLkDWK1cKAKKbRJHueaECOuFMVs923uWMoN8yON8GxD1KF8cL5ZTELbtix4YKZG6nXMvYLO9PM74Ko7dGN5720edo2LyiLx-olqmuTyQYGDYoIc68e251nA1Ha-H8gjPo_v6_LMa2sfQpSBZ5i0YB63GhF4IaiRu9id8c1Ks1v8dqBCG_aCyyUobi1V9FLctahJ8',
    ctaText: 'Konsultasi Layanan',
    serviceValue: 'Merek-HKI',
  },
  {
    id: 'perizinan-usaha',
    category: 'Operasional Resmi',
    title: 'Perizinan Usaha',
    description:
      'Pengurusan NIB berbasis risiko, izin komersial OSS RBA, dan sertifikasi teknis usaha.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAyeqc7Pfg5OjabLCcYs3FXjFAXFF7tWCXEkvQGgnI-zKLF0N0ChWWH5OiZc9lmoWxFgWiPT63kMCLwTVWLV_I07eA0TgPJ2OPsSKqQmzP0FywtWTp3FmB_mg0-mlgU64zrM9mBhK75zeeqrQJFbCRO5FJG1BPlcwCzwAMeNB9iN6gAoS1ILLQGFsEocleEmuKe-TiryY9z-lYz2fuMgFxtiMLEhRFOpnQS50rgenXe',
    ctaText: 'Konsultasi Layanan',
    serviceValue: 'OSS-RBA',
  },
  {
    id: 'layanan-imigrasi',
    category: 'Expatriate Legal',
    title: 'Layanan Imigrasi',
    description:
      'Pengurusan KITAS kerja/investor, izin tinggal ekspatriat, dan visa bisnis lintas negara.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCJB-PxCDCl-ynA1zHhX0uPqTEVLC_bkTMNKAa3kuduF4jPrIQAoeFSdE4PVIGO9DP_6yyYMzsaPOTMH4Lc0L6GsBvGiWzS3XLQVOnfZoXWx3bZ1ii4mk07LLRw-JopsJww9ehsmf_mbcSbpWw9IZHHlPkGHkzKDNlo6sJMdnr8hOx6D27Yf03icdg12_ecNuleHpoZDLLZgw6E4TcaBqqGJhx3D6_X6OLhDub2Q5s',
    ctaText: 'Konsultasi Layanan',
    serviceValue: 'PT-PMA',
  },
  {
    id: 'sertifikasi-iso',
    category: 'Standar Mutu',
    title: 'Sertifikasi ISO',
    description:
      'Sertifikasi standar ISO 9001, ISO 27001, audit berkala & sertifikasi manajemen resmi.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAJdOBZSxdlVgrcHGbKYRf8Ix2r-T-0IJemLEBF7Ho5bPce3GfdZALAPj3bRooX2WCG-2YAkbjyKKR8m0mnLd6ZfPqjeswuVgfJOOA6vm2IUh2Z8NaCzNVVX5Ac2WVCtwqtIXOrPgAVYsbjhdyqN2_nX5NTPqI5k0eQTwRCrcGbTx3u5c0py4HLPhlp2vdZ0sv17oVroR8qcTOwNM4EemZfhSfPqHLxAPVxyumbCXY',
    ctaText: 'Konsultasi Layanan',
    serviceValue: 'ISO-PSE',
  },
  {
    id: 'dokumen-perjanjian',
    category: 'Legal Drafting',
    title: 'Dokumen Perjanjian',
    description:
      'Pembuatan & review kontrak bisnis, perjanjian kerja sama komersial, NDA, dan somasi.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDWVHduUDotkq9v50-HCENqGAXyCPWNfiW43AcRjk8ce_A2IQIzOCiGCaUN_ZeQNfnzmk4O6MucwHZ9mSLTKJdWXBJP8fpCtoWAyMhDRJmIRTPYtdQNTzok_GznIsTivi_O8sJmi2FaR18kjZgYf8qzjzngAenXu1sXSkwe1WP-MWRhSNHMcYMhkIcvcXHYa7x4HjQ7TnOHqSf7KFFN8DlvlCOs2D6rXVc6WLODUCg',
    ctaText: 'Konsultasi Layanan',
    serviceValue: 'Lainnya',
  },
  {
    id: 'press-release',
    category: 'Media Relations',
    title: 'Press Release',
    description:
      'Publikasi berita resmi korporasi ke 30+ media nasional terkemuka guna memperkuat branding.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAAztJZkgvALh_1GLZXeRiB5fWp0D1oRe2BPPrfVX7m5BcZNjqZDuGQe_8d5HZxp8XUT7H_b5TtYfk3jX0ZvOa_9Ud8LfDurAJ7Y1v_pWJn2l8v5T25Aaq3os3g3YeVbMP5KdNWrIjhBm8KlnEzIFrOm0iDI9WNhgtfmJd7vAEkUiW_H0g8f_yh4ZnLU3CMqSp9X6Q21uSRaQqxQWiSxV1oKJH1CRUivlPJ3u40ymUQ',
    ctaText: 'Konsultasi Layanan',
    serviceValue: 'Lainnya',
  },
];

export const PT_PACKAGES: PTPackage[] = [
  {
    id: 'basic',
    badge: 'HEMAT & PRAKTIS',
    badgeVariant: 'slate',
    name: 'Paket Basic',
    tagline: 'Solusi legalitas dasar lengkap untuk mendirikan PT secara resmi.',
    originalPrice: 'Rp 6.000.000',
    price: 'Rp 2.999.000',
    processPendirian: '2 Hari Kerja',
    processLainnya: '2–3 Hari Kerja',
    facilities: ['Pengecekan & Pemesanan Nama PT', '20 KBLI Bidang Usaha'],
    pendirianDocs: ['Akta Notaris Pendirian', 'SK Kemenkumham RI'],
    otherDocs: ['SKT Pajak & NPWP Badan'],
    bonuses: [
      { text: 'Layanan Personal Legal Assistant' },
      { text: '1 Kupon Undian iPhone' },
      { text: 'Pembukaan Rekening Bank (*)' },
      { text: '1 Buah Logam Mulia Emas 24K' },
      { text: 'Voucher EasyLegal Rp 50.000' },
    ],
    ctaLabel: 'Pilih Paket Basic',
  },
  {
    id: 'complete',
    badge: 'BEST VALUE & TERLENGKAP',
    badgeVariant: 'brand',
    name: 'Paket Complete',
    tagline: 'Paket paling diminati dengan legalitas usaha dan izin dasar menyeluruh.',
    originalPrice: 'Rp 8.000.000',
    price: 'Rp 3.999.000',
    processPendirian: '2 Hari Kerja',
    processLainnya: '5–10 Hari Kerja',
    recommended: true,
    facilities: ['Pengecekan & Pemesanan Nama PT', '20 KBLI Bidang Usaha'],
    pendirianDocs: ['Akta Notaris Pendirian', 'SK Kemenkumham RI'],
    otherDocs: [
      'SKT Pajak & NPWP Badan',
      'NIB & Akun OSS RBA',
      'K3L / SPUMKTTR & SPPL',
      'Sertifikat Standar',
      'Angka Pengenal Impor (API)',
    ],
    bonuses: [
      { text: 'Layanan Personal Legal Assistant' },
      { text: '1 Kupon Undian iPhone' },
      { text: 'Pembukaan Rekening Bank (*)' },
      { text: '1 Buah Logam Mulia Emas 24K' },
      { text: 'Voucher EasyLegal Rp 200.000' },
      { text: 'Dokumen SOP Karyawan & SOP Perusahaan' },
      { text: 'Dokumen Kontrak Bisnis' },
      { text: 'Stempel Perusahaan 1 Warna' },
    ],
    ctaLabel: 'Pilih Paket Complete',
  },
  {
    id: 'express',
    badge: 'FAST TRACK (1 HARI)',
    badgeVariant: 'amber',
    name: 'Paket Express',
    tagline: 'Pilihan prioritas bagi yang membutuhkan legalitas kilat dalam waktu singkat.',
    originalPrice: 'Rp 11.000.000',
    price: 'Rp 5.499.000',
    processPendirian: '1 Hari Kerja',
    processLainnya: '4 Hari Kerja',
    facilities: ['Pengecekan & Pemesanan Nama PT', '20 KBLI Bidang Usaha'],
    pendirianDocs: ['Akta Notaris Pendirian', 'SK Kemenkumham RI'],
    otherDocs: [
      'SKT Pajak & NPWP Badan',
      'NIB & Akun OSS RBA',
      'K3L / SPUMKTTR & SPPL',
      'Sertifikat Standar',
      'Angka Pengenal Impor (API)',
    ],
    bonuses: [
      { text: 'Layanan Personal Legal Assistant' },
      { text: '2 Kupon Undian iPhone' },
      { text: 'Pembukaan Rekening Bank (*)' },
      { text: '2 Buah Logam Mulia Emas 24K', highlight: true },
      { text: 'Voucher EasyLegal Rp 400.000' },
      { text: 'Dokumen SOP Karyawan & SOP Perusahaan' },
      { text: 'Dokumen Kontrak Bisnis' },
      { text: 'Stempel Perusahaan 1–3 Warna' },
    ],
    ctaLabel: 'Pilih Paket Express',
  },
];

export const PROMO_DEALS = [
  {
    id: 'hot-deal-pt',
    badge: 'HOT DEAL',
    badgeColor: 'bg-brand',
    title: 'Super Hot Deal: Pendirian PT Complete',
    description: 'Diskon s.d 50% + potongan ekstra. Paket lengkap legalitas siap operasional.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAruoYe8o9M-HCu3Gy5oYIVcoFpT3t6k2iuFzZfZc2IFBXM0KqOXiSgHaUX1qJI6EpWdmw1fGS3qRu-m-K331Lt_1JQR_FAhWp-3IwgRQ9TdIEa3PAp_7DZR3t4vpiydLDKchpyLzJBDM58EDNsun8f52pdhAsb2blpuT8zd15HpUk98CiZ4va0Ed9z6QW5XNbtqtHtc-cmgaWZ_hE_GsjGgdA3BdQDBemaaVCOJTk',
    alt: 'Promo Super Hot Deal EasyLegal',
    serviceValue: 'PT-Standar',
  },
  {
    id: 'semarak-usaha',
    badge: 'LIMITED TIME',
    badgeColor: 'bg-red-600',
    title: 'Semarak Usaha: PT Perorangan & CV',
    description: 'Harga terjangkau mulai Rp800 ribuan. Cocok untuk pelaku UMKM & rintisan bisnis baru.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAcRWq5bVt8EuCENKwtzjzp5hAHbJDKBSQjKRpjxtWmLp2wH_4NXNCk7FnPo9uKNmZ5sshsrX_bx9n2hR0VxrkROZ9yvhwZqUoROrLbwd3eojhS82Ut91lAeFnughpQyg3p2py_uw5EnFyBfl_yaskSuVivuJoxI56wswu3r_WhFoKr9d6ESLhdnZWYIQpPysQDYLXROpTsqScEPdFjr0Jgc_i1O3GwVbu0Sm9Dp7M',
    alt: 'Promo Semarak EasyLegal',
    serviceValue: 'PT-Perorangan',
  },
  {
    id: 'bundling-merek',
    badge: 'BEST SELLER',
    badgeColor: 'bg-amber-600',
    title: 'Promo Paket Bundling Legalitas + Merek',
    description: 'Pendirian PT + Pendaftaran 1 Merek DJKI terlindungi hukum secara menyeluruh.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB-kr3mk_kW0QE6he3J_9g9H-9MHkUdlBlN4MAnNUeV7c13v4ckgcFIL9h41AYpuOOvfaDFnncbr5eP7bPqDRBaa9MUB1WstBHnLqj8b7VyAwC_KtM0NGUwmViwa3v3Qa0-UNf9opgIGqPQe7BSmXiYt13nSLKhp2Eqg1SDJn4KichL-g14qBvKKHhepMNMvfrn7rlV4wnAQkBhjS5KL94rEAx8VTBJYU2jx3iDsMM',
    alt: 'Promo Hot Deal EasyLegal',
    serviceValue: 'PT-VO',
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'bandung',
    city: 'Bandung',
    badge: 'KANTOR PUSAT',
    isHeadOffice: true,
    buildingName: 'EasyBuilding',
    address: 'EasyBuilding, Jl. Cihampelas No.201A, Cipaganti, Kota Bandung 40131',
    hours: 'Sen–Sab · 08:00–17:00',
    phoneDisplay: '022-3209-3292',
    phoneHref: 'tel:02232093292',
    mapsUrl: 'https://maps.google.com/?q=Jl.+Cihampelas+No.201A,+Bandung',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBBEutoe_wJLPjIjoEzFUq6zWMMamN1ffedIKrr93zkdw9X5nZOTeJ4IW0yXPBH3Dy9CKDyDSgcmJFi87GTORopEZENnjT--gMUrBv6SaXhR2GVot4Yh2j2mqKD5-4gtvpuMIoesE4nPpIO-s0s0RrYClFnwBJZpsPYlR7agcqdAzE6e0sJqoA7BE8m2dNqCQPlBT42TalGKZ2jq1L_csFZL3QnrYpHVM4lrwAQWN6byEXcfFLpeJMh',
    imageAlt: 'Kantor Pusat Bandung EasyBuilding',
  },
  {
    id: 'jakarta',
    city: 'Jakarta',
    badge: 'BRANCH OFFICE',
    buildingName: 'Sovereign Plaza Lt. 12',
    address: 'Dewata Office, Sovereign Plaza Lt. 12, Jl. TB Simatupang No.36, Jakarta Selatan 12430',
    hours: 'Sen–Sab · 08:00–17:00',
    phoneDisplay: '021-2940-0153',
    phoneHref: 'tel:02129400153',
    mapsUrl: 'https://maps.google.com/?q=Sovereign+Plaza+TB+Simatupang+Jakarta+Selatan',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZQTo14keTImzZ66yVsk324XHDu2aNOwLImoh6mS2j-qRAqLdkd3z84NKgOJlduB79foQk7cpg3uwwE2X5q5jbFHvNqe_nEQ5dR3YD-qj7QzApfchjrSieCOy-Tv8fI7RUNpOwPclaZqzooroeEdc_0xQGRwKraC789R2pS8TdQxAHVyP5mAsIo1ZAc_vPJEsqY8eUIxUqafJxddAYICm_XudG5KaYH3ppH1FOV52adAV5TRuf5iHX',
    imageAlt: 'Branch Office Jakarta Sovereign Plaza',
  },
  {
    id: 'bekasi',
    city: 'Bekasi',
    badge: 'BRANCH OFFICE',
    buildingName: 'Emerald Commercial',
    address: 'Emerald Commercial Summarecon Bekasi / Grand Galaxy City Blok RGG No. 15, Bekasi 17147',
    hours: 'Sen–Sab · 08:00–17:00',
    phoneDisplay: '021-2940-0153',
    phoneHref: 'tel:02129400153',
    mapsUrl: 'https://maps.google.com/?q=Emerald+Commercial+Summarecon+Bekasi',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPsE62TrrsLGkJYV7HAvzx7StgN8QeU47szKnNzUEACFqccZr3yvcHOWAf05jsZgKInzF0tWaaDwsoKTiQ2aJAPSP6K9Fnbwlpx4f1JceWa19JlQPMNnVoYkUdxnbZqazgR7utqLi5yILgLfV1lIz1a0DiCi8zE2ICVvQAeOYUxPd_kaCprKXMPihsMVSiKvo8S6gP6uo75eew1pNGJLKTQ1M7Xv9Ekhm6RYikbmxRBonu_oP47X_s',
    imageAlt: 'Branch Office Bekasi Emerald Commercial',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Auliya Rahma Atqiya, S.H.',
    role: 'LEGAL OFFICER',
    bio: 'Konsultan hukum profesional di EasyLegal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC-ftL2aer0eIvGzPYoNWJdvQ-ATnscen5WDxsSGzN8WznmZC-H9extLCSuTk6Vq3OiABIUNLEx3lGZBVobWlMW_2j78-C69aRSpaYlEA5_RfZtd47k13t3A1J-bYv1xmrAtrVr7zUVO5caN-wonor-o3FJxG55wYGv_ZJg5flx8Doo9kPRLJmJf93kkDf_INBcS-0yW5bEqdhN_EdDC4ywrecS0wY90F58M0ruRRmpEsd3oYcZoB_4',
  },
  {
    name: 'Amelia Ingrid Taruna, S.H.',
    role: 'LEGAL OFFICER',
    bio: 'Konsultan hukum profesional di EasyLegal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB87rdH4r8V_fnuWzRg4E5aW3c2UszTCfBoajycUl-3MSBFcRrXAImwPrOdmQJwHsrIN3_Wodbyyv2sVMI2JIhbZI7XJDl_NIZVgNgRaJBCl1bYtzk_la83HqJp9mJWrEHia-APxV8IZa3nvyDOvuadSbLvE-QygLW7YIoNLRWfNb7oVxYdZAzocN0fpVQDEAqfRt4LXrPGyOf9yjOllqTSV4loXnYGH_UcI1tkybvEGO2x5cZkc6RB',
  },
  {
    name: 'Akmal Abdul Arik, S.H.',
    role: 'LEGAL OFFICER',
    bio: 'Konsultan hukum profesional di EasyLegal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYPjqEZfzUDNbes5Y8HKnPtDr2i4gcMgxzJ8qWPELTnFGt15rYbulMCVoBpRH9jP19qc_D7nFNmNq8P_wKAGZtaRJzRm7aeTg_rjQ6-z8NGSL6eRQXZ3MfhRqrLvY6BiNv3gsBUtQnTTBlGjYXa1Zb53DFwRGLOcLHASTnJFoVrdyNJtPKt0LVJuiG5WXkVcdwY9MUwSgxKOme6bv9VwBUP4uZbMlvfTMWnqZlOcchKf8u-xHEdZC_',
  },
  {
    name: 'M. Rizqi Fadilah Sidik, S.H.',
    role: 'LEGAL OFFICER',
    bio: 'Konsultan hukum profesional di EasyLegal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHYrEpDoom81ZWZ-y45gLAwF9R8PkakJBE6BgPcxasIR6MPRrHyitSYd8LDuyM0HcZPkJNPkyvxQDsWnnAaGETKwvmVvl_7t0znVcCYm3P5kcAXrRbY6T2O5KDdWeX8Sbr3X7SLRr02sH8XuHqrV24l_ktjH8GMRGDfKGzE2j5raylsLCd5fQYJTJzAw5GKJnn-p-Xla3xVBaYk5ITG_EpdS25M-bmAuEvsdXGyTdPEDfhpXaL7tPe',
  },
  {
    name: 'Naufal Nandi Pinto, S.H.',
    role: 'PERSONAL LEGAL ASSISTANT',
    bio: 'Konsultan hukum profesional di EasyLegal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAYyLsGBbkUW7ZtTFS4xssS_X8FdC0aIdlxS64pkOg9EekHewuckQqrvr2UJjcFwf7t95QbQzDf5bCL1CzYQkQxSV_qJ3UCG_ZgXvKXyR0jXIwxzq4z_jcEM_UY6Z_YmX11oMOQBJ0-6wf3gTHLRp4VeFLEjSIj3fVKWFVpI2OEFq1rKEdYaoswcXYF9WSGPMPBJJfrMtucjGKZVGZ8RyOaQSoWqP0PZsYZlnoqQKjJtPD-BNfHyWeu',
  },
  {
    name: 'Mayang Cahyati, S.H.',
    role: 'PERSONAL LEGAL ASSISTANT',
    bio: 'Konsultan hukum profesional di EasyLegal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBN_Wjm7iZIJGtZ8ur1sy245oPSp5ezJf0UhP2bAyqiCcFsAY7aRVsl83hA__9iRuRPs8sMo-GwhlHqBHLRA_s-aRUaEuOwzAUWDaiZaKu1G3_h3wlLOM_Oi9gUlNn1EVZDv6HXFB8jGptIh_H-2jKAR3EtmjjuvNdldhuNUpEALtomX8VvT4WTDiq1Cz_Paw48sBpcHnnvNrESKusA5Et-8E96Wu_cFttsDIgW5h8pqZUJbbHCzbi',
  },
  {
    name: 'Indiana Oscar, S.H.',
    role: 'PERSONAL LEGAL ASSISTANT',
    bio: 'Konsultan hukum profesional di EasyLegal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuANhn3U2nqJAUO1UWbEyH9b_9lPOrKrXm1MNEE9s0fCHZh-tRiOgHVA_kAiATjqh7YKLGH6Kg_WRZybVvYRssPh4qvyCk-T-bIQpvyj9aRDy8AuFe1FV_Q32NbpU6kYpjy8B38xy9JzdcNjlVfKZJhG6TeKcHO91MYPtzG-lGziH1dgcs8jpCyRNBb03_7MFHU2fGn3VhMDzXWCjagYqNJTocNKBFVoZVEZy-0CDOZETY3TonQWSTog',
  },
];

export const GOOGLE_REVIEWS = [
  {
    name: 'Dedi Alamsyah',
    role: 'Founder PT Solusi Digital Nusantara',
    quote:
      '"EasyLegal benar-benar solusi cepat! Pendirian PT dan rekening bank perusahaan saya tuntas dalam waktu 4 hari kerja saja. Konsultasi via WhatsApp sangat responsif dan tidak ada biaya tersembunyi."',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD3gCBu1lx0mtxWn_GgsyhP4eRog3BEv1BVlfFT9ZRBgztngj-UYvtMbaOpWUfoQgAOAFanENOVSJdIqxMI8J-hZLXWPLjumOUbTGdRauce_BUNEPubppoC2PlBdX5CnnZj4_qI91fQY4U7t2v9SxQXi92yzdS7vdyaeeDWI6ZRNKcz_wPhaL8-urx0NQ9LLJhJHiu6HuG9Czo58OK3FRU--9PSxG8dCnOoKLtG6ls',
  },
  {
    name: 'Aditya Dharmawan',
    role: 'Managing Director CV Karya Prima',
    quote:
      '"Paling suka fitur tracking-nya, kita bisa pantau draft notaris langsung dari smartphone. Ditambah lagi sewa Virtual Office di Sovereign Plaza sangat representatif saat meeting bareng klien korporat."',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDRM6VWvmgDEsdCkPDTJjHBHQJ4sntV88b_9UEyTgAzFN4iAzsqaQBsWT1DKm2da9isPLlI-BV1tI9gDXn27fmarw31kJcMULi0YgMJDbJhadpg2QvxwihpxUFI-iMqFxcl0GhPam26QAlKB6AdnRvDweNmg9cGAaGJ3DasKW2KKy5gAajhu_ffpL3lqDEg6KkYLq8PmgfXNDOAK0uEmnWzcjef-3laTJyKlr1a_No',
  },
  {
    name: 'Siska Amelia, S.T.',
    role: 'Owner Brand Skincare GlowNatural',
    quote:
      '"Awalnya ragu mendaftarkan merek dagang karena banyak yang bilang rawan ditolak. Tim konsultan EasyLegal melakukan screening detail sebelum submit ke DJKI, alhamdulillah sertifikat terbit lancar."',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCS3y4jkkW4A6UIFK6U_tqnZZKpEHIwje4izNV8s4W2HpTv3dGpABnYPK3v6_ge-R6Jx8_CyqMj9kBvaqsGwCdPuA8HqAu5B90Bcr4bcI9h6PUB8mw92I06jPa7ICJOwKX6elimG4qbs95pF8saBrsq8P6rkf2eFlKCt-WaMoXQogfMR2GWfDZdBDCQDPsU8POfeHkULFRAmEVsl0dcQ4AnlDz5DdQQLIyHY6Zb3n8',
  },
];

export const PT_FAQS: FAQItem[] = [
  {
    question: 'Berapa modal minimal yang harus disetor untuk mendirikan PT?',
    answer:
      'Berdasarkan UU Cipta Kerja terbaru, tidak ada lagi batasan modal dasar minimal Rp 50 juta. Besaran modal ditentukan sepenuhnya oleh kesepakatan para pendiri PT sesuai skala dan kapasitas bisnis Anda (mikro, kecil, menengah, atau besar).',
  },
  {
    question: 'Apakah bisa mendirikan PT menggunakan alamat rumah pribadi?',
    answer:
      'Di beberapa wilayah (seperti DKI Jakarta dan kota besar lainnya), peraturan zonasi mensyaratkan alamat PT berada di zona komersial/perkantoran. Namun jangan khawatir, Anda dapat menggunakan layanan Virtual Office EasyLegal dengan alamat gedung representatif yang 100% legal dan lolos verifikasi OSS.',
  },
  {
    question: 'Apa perbedaan utama antara PT Perorangan dan PT Biasa (Persekutuan Modal)?',
    answer:
      'PT Perorangan didirikan khusus oleh 1 orang (WNI) untuk kriteria usaha mikro & kecil tanpa memerlukan akta notaris. Sedangkan PT Biasa (Persekutuan Modal) didirikan oleh minimal 2 orang pemegang saham, dibuat dengan Akta Notaris, serta tidak ada batasan skala perputaran modal.',
  },
  {
    question: 'Berapa lama proses pembuatan PT hingga selesai dan siap operasional?',
    answer:
      'Dengan sistem pengurusan digital EasyLegal, proses penerbitan Akta Notaris, SK Kemenkumham, NPWP Badan, hingga NIB OSS RBA umumnya selesai dalam waktu 3 hingga 5 hari kerja setelah berkas tanda tangan lengkap.',
  },
  {
    question: 'Apakah saya harus datang ke kantor notaris secara tatap muka?',
    answer:
      'Tidak wajib. EasyLegal menyediakan opsi tanda tangan dokumen digital atau opsi Personal Legal Assistant (PLA) yang dapat datang langsung ke kediaman / kantor Anda khusus bagi klien paket Prioritas.',
  },
];

export const AFFILIATE_FAQS: FAQItem[] = [
  {
    question: 'Kapan komisi affiliate dibayarkan?',
    answer:
      'Komisi ditransfer ke rekening bank affiliate maksimal 3 hari kerja (H+3) setelah klien melunasi pembayaran transaksi layanan secara penuh.',
  },
  {
    question: 'Apakah komisi tetap berlaku untuk repeat order klien?',
    answer:
      'Ya. Komisi berlanjut pada setiap transaksi lanjutan (repeat order) dari klien yang sama tanpa batas waktu, selama klien menyebutkan kode affiliate Anda di chat pertama setiap pemesanan.',
  },
  {
    question: 'Apa perbedaan Kode Tanpa Diskon dan Kode Diskon?',
    answer:
      'Pada Kode Tanpa Diskon (contoh: ELHAW001), affiliate menerima komisi 100% penuh dan klien mendapatkan bonus Ruang Meeting 5 Jam/Bulan + Layanan Resepsionis 3 Bulan. Pada Kode Diskon (contoh: ELHAW001D20), 20% dari komisi affiliate (bukan 20% dari invoice) diberikan sebagai potongan harga kepada klien. Contoh komisi Rp 399.900: diskon klien Rp 79.980 dan sisa komisi affiliate Rp 319.920 sebelum pajak.',
  },
  {
    question: 'Bagaimana jika klien menggabungkan dengan voucher repeat order?',
    answer:
      'Klien repeat order dapat menggunakan voucher diskon tambahan dengan batas maksimal Rp 500.000 per transaksi. Nilai komisi affiliate dihitung dari sisa nilai transaksi setelah dipotong voucher.',
  },
  {
    question: 'Bagaimana perlakuan pajak atas komisi yang diterima?',
    answer:
      'Seluruh nilai komisi dalam program ini adalah nilai bruto sebelum potongan pajak. EasyLegal memotong pajak penghasilan (PPh) atas komisi sesuai peraturan perpajakan yang berlaku dan menerbitkan bukti potong resmi.',
  },
  {
    question: 'Apakah ada biaya pendaftaran atau target minimum?',
    answer:
      'Tidak ada biaya pendaftaran sama sekali (100% gratis) dan tidak ada target penjualan bulanan. Anda bebas mempromosikan layanan EasyLegal sesuai jaringan dan ritme kerja Anda.',
  },
];

export const CLIENT_LOGOS = [
  {
    name: 'PT Samudra Karsa Raya',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA78vvLMShh79uFPdApw5vk3U9VnGFRPlYkSI5pm1NvKGcNQa5rnmCfhxcIFxinNULxJYWmLUA2LXQ-9_O6P2X1hegh_kWMyNIRLgoLW4adw_jE9rNUgJP42uMr6Ogz2JvKJ0u711NBP55jza1L2mLYibHX_XN5pcg8Gdt7tmRqc5PMYC4kPw4DRJkm5B8xf4F7Ezh6SaYFKmy93vkWR2PDAqrIMpXwTua4-quWmE4mggVpIAuzK5XU',
  },
  {
    name: 'PT Amerta Berkah Mandiri',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTr2CgqOCv0GOjTCiJgYN879itLemoWBG2r7qcmpBl1BgM88WLhSivtYyxO4lN4XGOK_EsY-oYxYUWAydYrXD2cQZsxFaY05ecL-SA-J8xUz57hZWShhWe447HIu34P2m9gnbOHD34NUHlcraoYY6HDegSEy1Zk1CSVViGHk9jNx2FmxUxiSkuANhRP0dI8j_ASko74yu0Fk7mymejyXP9URNYB3_cGOz7XC0giTfB0-DVH4oFBKnv',
  },
  {
    name: 'PAN Education & Training Center',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiZ5UNW-REuwJxP4zp4Ug226yVO-oNKKjwptfZWn9zET4rKd6xndTu0XMgQcGhNpep4MtPYW-NLV_Sfh5xxr_p4q_4anrfuGY1SdxCOJbBaAoon-ADluqi7d9Y21LrxxCBH-6btRoi3-sBKWBkD85EbndnOVd06egbUbuMZr-v8fMXeJjmXanua2dhFr19qv5OH7Fe_6mDhVDoznkrLQC3DWxcFoQb6guG-gNd1HXraPN0BNKp_BxP',
  },
  {
    name: 'CV Sinar Listrik Indonesia',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu556qNRc3VNay4nlc3-uz5-8KZQgiGLC5CGkKRq3cCvOrL6H3MB_y5zVKkkwGzZQ5B-UsKZM9gahLGwosbKJaKN3whDuipqe7RZt5pWIExSSKhTUi_Q8hPK4kbGogvTQrr5xlQ4o7_zPFp-FjroH6g5RscaaAoGUJVH2gJPyHV6ADkGY-K8xQze-T8ymyDC2nb3MZcze9dbwOyjfwV6roUt8QP-7LQ4x7rZDwJCQVf0loM4kSaY6I',
  },
  {
    name: 'Almaz Fried Chicken',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChcFQhtzeIzrOVD3lGp6pGjY-mFQsNQbHddgYwBG7FTJJzY7tGypZEeOjQkyab6NCDepBDko0agYKYhBll1SIys-kvhDzA0VfWAz7mvHj9MO7tbJrgAuRidCwwE-hyHUEGoUnvPI6DaX3wzfbeey1wsFko8iuKNSKdt_lQhKnwA11voOUbxL8A3YEE2XqP-Wt67Bz3n_gG3cXgELg5I1HcXJQ0rRcNbsZA40jZ9dy7Gjo8-kOoiRRj',
  },
  {
    name: 'Lupakey',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn4HS7J4xn3Wml2Qy1XMTLh2Os2NfSJTr9vXjEJYfabc-R-PuSqvkEKlppYMk0PFjmWDYzLj9CHVHk45lChvwu1gq8clGH_zK9qj_JEqzC2qjOXWRt_xearSobyxY9RjevdkcO--Qg48oq__rTzLx5Rib7bvyB7djN5iUDv2_fTh51gv4eP3o_V_1aoZy8mHgGFpm45I-hy8jmCYZ1pnXoYf7nM_FmMFF8xW8juMsBwD9zXTL0AjIn',
  },
  {
    name: 'Heartness',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy7t8OLLpOrV-SlphedXW__J9_mKmefM2etH9AGrU1dKyKwLbYZTNHYpqS00r0qQ3UyOrXSM-y65euenGTr07MTdhp8x5iviSq0zhI6C6B8E2FaS1aCdQrqb0dpNzs5KdeicC7Yl_09APd4CGE_YCPo93xFmRjFllFzab77MBul8ro739xU54jP-NI-e8gqTPoBbziKav8KhbNQyyBTdoZ2Iy7QM0Z0bpB96aZU58s-k-cgL0LLxqv',
  },
  {
    name: 'Bebek S2B',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABJEuLUqy5GFECA6EmVzYvmh24jiF3kMxy3TpKlA8ZMNUmqA-xS0xwxbyLtBaRlk4JAyC6JAyk19rYokShyYjYZ0OP2oBDHw5Pcllqp-9uWzHz3_MFoU-DUWnEyCE4KKFvfZ5rCpELNjoGPvKXkfAlnIJ-V6nNEgJUmGtQ7z51ZpHGkkF6ojmCM_VDkyeNL3AdRkTQXhGVc-BrNcnSm9_kDUuZCm5wTZIpl3xW1dDw5gFbeUtJmIQm',
  },
  {
    name: 'Rae Apotek',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvgYxLqk7aqjFulg6qsnt1PbmGAOQiDuJi2QHh6ltj9YN0Cytse0PEiT97J95QNaS-BwWhUHyZlZAvie_JjobYAdk_nCizK_HxNZQs72ECbzHfY4UJsAPdEq7ranY9fpgfmTMiC42Py7qWhZ94V-bIAYOsxJ0qp3q8NRbC5rt-563fAI3aCIIgaEhN4KGv2gDrb_w0z5zwmp5KtesgtugR1_o0W5OHxXhfQ4hChUZm7MPjTQqFUYPW',
  },
  {
    name: 'Oribest',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAb4F4E7L-j2Fha0qJeO8sZB7oEMj3B-WkgVmfsB1tYj8jDE-JdWLHFkWFs4X6XrDDKjEK70hevlvYWw0UEUI92m2bKHVI_VMgmbZY8a-h7nMw4vQ6PjOOMvKQjxvzumer6ovjreLSH1Y5Dvjli6In7bZEmyQshmgNBfnztK2AXiQa7tJ022FYVHuH8oKly_gCytkC3Nh8s_4AZoYp1-5sC__MnZlNyY1blea9n0qnV7TxTE19sybtQ',
  },
];

export const PARTNER_LOGOS = [
  {
    name: 'Bank BCA',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZ0deVssxNoVLc47ptEkhluNyaG7t5bO_mCMSlSvcsrOjgObN1OanxJq4huDX3dz88GJkdLDEyo4U4i0R4vRlhhc-0zmGL_JmAWGTXC5ktpUSIVLf1FgtcWyNfk2JpABAMwXGO-uxvkjpESXyHX76cptiL_gzIM5WrgWwPypLb7X_GcAXZ6pqw0exuNPRCpS4Y3PJ2Y0XInA9hU4_jc5DgiqhiXzVgRgOFQ4hJs2qUhTfB_HlN0VwG',
  },
  {
    name: 'Bank Syariah Indonesia (BSI)',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxc6Zxd7Jnw6eZcXszppgsOFnVpenb9Q5cJwA2QjYNebO6l2KAknHcotCOuVjHFklzMP-ND1-B0_5ETMqE6MC9AkYegtBi6KpY6aQH5aXzDw3jELt9seuHwB5lnNa85v0mlnmytA4ZY10JeG_aqildP7O7k2eWTr1cd6RxVhwQm3VLkGsjWvnvZO3Z-6hx02T150_nAAP_J1ZeSSTmssMBTb7NTa1c4WM4amIp7TTp4kua1dOwMj2U',
  },
  {
    name: 'Mekari',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBE96pdNyfsV3feBIpzSdsUfDzT8yiGI-gRbHcUfb5G81jegjkriJBs9MiEsu-ZE4EIEHRw_41TnSxq22CSXR71cOUdXK1TetZ7LQKfpkgu_37QTZkdK2EONV8zV5ylWnLR78R3_bTWGqN1faoAo8EB6PdIUKgOvDiYyLT72c1mbiV-DojqjIFiOYLJqJe_jPNidQtbWlOlujUXqr8S0rmbg23Zla3CFteJH8aTC5BW_Ty0B3w0MTc5',
  },
  {
    name: 'OCBC',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6sKT0PIwJnvSestVfh6ac2PZ8wLJ4Sl70WvwTh1icY6v09Nff1uwgnin4IqRckt4X3bvPSUw9MzbR0IzKF7NOEqBSFzWORrlYP0DK9IwePirRPOemsT-ia-yLKMGwwLQ7H5eP-dXhKVxktrDkxz6anW0EthbWPC3mTOWxSYpfZ6aVBGDm-GAmPqTANOVvdNA9pJJRZmX4UafXq9TMtlhmTu8O7fW6rfrlKe5RXWkPTTb4MnyFCtkt',
  },
  {
    name: 'Permata Bank',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdUtRN-a8OmwJrlDirCpLko0KLfLrZ9d_8wUEagQg_Rxz6cm68KPc0z_O8kArNScE6ToXyIRVmSbOp5QYXl2VKpQXWKPi8NvfTJLJQnhsDkglCKryFsUT7Y4KZCPVH4toN8MHZd7NTrUNoXKzHJ11b-sEsbYS6GxY9c6jXb065NlNgZuYOoLzt-hDO5YBEATUJGY3q5X74SoynoWYcwGacwRcXa7M0h6_v_nqJdpzJgHViwJA3CqOX',
  },
  {
    name: 'Privy',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD77Jq3NuSf0_kG2kdSPCFKyxzvloK8x50362KB5B2y5EfwTIWfzQAlgTiyl5RWVNGnsq33bWhHuPClvgoP9ZoJeSoi2m7p9SATbnOa84vJdKikg9DyQ4VIPTI2M-cRm2EFtq-NUIu7VfdhCjbzR-TRZLREj1g0w1Yzcpg_cU1pm3qW2udg3xGHNKIlemDBRnxRdH_nXiFl9O5ODdpbIl_ES-VVS8rkFhumvLZvCpkl6jYJtX8ieimt',
  },
  {
    name: 'Everpro',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjehBk4xbkaZcoG6ctlpY-cb3UItxgPCn78Dppgr9vvCJW0L-Bes6Q09MN3Dh6j5XTzGarOF5rIoXf5kOqVmSBTUV5K0dMPk3hZy3j79mvK_JXDBUg7n29dNG9aG0836hN8wVtktWCZlVx93L92gwFuF_IGFa-q8Kl1C-O8mwzkJy9AQTV1DEsEgXwqNiaDt1lEY0s-d1NaYj2qUVwdZVqB4e42JzoKwr5ig_ykup852Aap1GnBm8q',
  },
  {
    name: 'JNE Express',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvVnDduYXzfrGZZeNYquWcJTO0RhsFK14Ot2rhv_4FBo6CTnXF-FfKe4rcTCx920B6FRv4uBSlyp8JC3UbuMR80-pZV-MViUdXMG6N9qyyxmBL1oL5S_S_-yHqxGVfqVCXBhjXRJoPhazk1J2ukRm2YxAIJn4lyf1wrfajk9KO97AYh6Lgb0WeFUADLSOrNcpcJ-7s9ZwDzAQer9Z4U4uEdzsog-XRmlfH5QbiTBeYiX1xwhMm8Ws1',
  },
];

export const MEDIA_LOGOS = [
  {
    name: 'Kontan.co.id',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpGSfxvXdVVjTtTdURIignen9PaOZptoCJ2CifYb5s7emFme9cyZLUYRyMQ5QMtndw4n9_t8VKZfKYfl0w6k9toPDwhl2spWZSqvivzf1PCrGnEwiEd68LdBzo374icmJ8JICEtBLUmgemzNiBibtJxFf_nydFRNMktB0h1K50CdFG10R0-rh3aSFe5sP87nrRGfFsOrHDDon8SPSJptk5BwJuc8A9Y-_470Y0GQQI98QKSWCL2jWJ',
  },
  {
    name: 'Tribunnews.com',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxIzPy83RAvc-CgMqJNBXnhiajIysiSYK6Vi6LMAgPAsUyvpNJDogY3jq5T4-A7HzCJ6pVRkOHt93LasNzrkm0QPXuSw5KWY5OoB87ULZGOcclOjiMuQYCqQopAH79uhnpWWrLnpB2PhOsW02FnbqLumZwrEkjR9O2HyMgunZGvkFXxrgWi-4dU6U-2PBsJjGrP2elGvFVBSvkPpT7cjjCP3ieAPDSlkyNYii8fdnNHmk9JaRuBN9u',
  },
  {
    name: 'SINDONEWS.com',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP4Vk7DDG_yE-5zuGhfxl9njS1nrx6bU129ldiTYaExhyTRnJyD4nWSLYzKJuGLUmkY1YttomWakFk4txEJVIKMiMvkyS9ZiDzR5AzGHRqFlxTDDQjS3Ut7EU7DOMnqLvMVaVuETdGGvnCtpXae_0QA5AGrUQbBIEBQdEOvp3nSLFeiRnJELS0ra_tCRA2LR0jHV77xaBA7NqiUQzxFWxCkIyRxiJYLca23s3evyJeJgApgpF28xkY',
  },
  {
    name: 'IDN TIMES',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAF7ns_C0_3LA4CXYYj8EG_7CCiWlP_rtIfXlJNM25tXboE518LdLcIlY39DtVCC5XdklmWXxYBWxGmOcov3Be1F-7fZC0vGPvu2ix-MqvuH0agCbvgyl16rvj8788haynyswgd3Y7kwFxpAK_VSjtg_LbrwuEaHJ-dHu7-OjQ7LY129Fp0bOEPlSM0l3WMb0ScG2IVPQF1LSCFCFWJEHx0Qztjf46e22dQBAzsRvAVJv54zWtb6FZd',
  },
  {
    name: 'Jawa Pos',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZy_xVyp60rnrGzwJ4nD5PnnLlnsYLbcQA-AkUl25YbVyVnGt28Njj-Z-fDCtSYAnKWA8Rz9aorrrPZdoUAZmugeuxVgm389DdcV8kD-4AJ70MAflX7zgSuO1bfGFrN7NyslnkN0vb9tCjxd3cGTcgsr_nRuCxGcqgTJVeXVZYrj_if0CPucrfz94qXvX3hpPBTvXS4SKbmlLfkggwscJvGIXrEbM1R90afXwqvo1o64XYXQBpSO-q',
  },
  {
    name: 'jpnn.com',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBL8R6HEWFzEQcSwOI4o44vnSQg_mbecLvenK3p_1s7hvAHOBe5ZGONEKteqbvyCYfJaW3ez0YM0syn-C6jz88DFjgTIUL1KO9ymcqwvfYKXl1SHjMsNEDuryqBDxQx6G5GkAjjZtolGjHJL54wCckAsXFIR_1IRwwYvJw2dTJmhYxb4AGskoVnepReYgr55qV3j3EOhfO65fDN9wdhrU5i2hezXDTU7vH8DNJWs7ir9SBLzYzWITWJ',
  },
  {
    name: 'detikcom',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZDvSCQhoeiuhoseYQ_0IHTQHO1SYsBdAxhICI9_ODlJDScLPQO4_MRdGiq2j5WfpWhb5JkINJ7AFFsaLabA_tjZuuF29BCHl0TGLD3IBeZGWkoBjHkDn_JOY2I9DGKF4rGi2t3Tf1wu0cMo96WddFvHMurhH3_6OlGZ5OOsCyCDKbioT5mASZZenYTOFN7Tlo2RGSIY0AUDsTWut6IqBltWwzK15C7jSk7H1PA0J93lAv9n0jTaVv',
  },
  {
    name: 'industry.co.id',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoSbacui85MQ4An9gr58itoEwXZghEyPwsNMd9BfwWdT5hWWlQLtazVtJd067FQr1lnvPQk7kzj0ajMWWPImyQrL52BmMYOczzwrFtZL3h8i6maC7doW-DBCIvAOKseSzwOx_gwb_YBED5wBvQkod5SJqC9HNtYz78krHkMXpqmAdc3z01v-bFF5x8YTxHc6wVFkqpwVOgLLS0DXhZxxyDF6JbUPhmZvuAKa9ERnbLxKCHo6t2a3gV',
  },
];

export const KBLI_CATALOG = [
  { code: '56303', title: 'Rumah Minum / Kafe', risk: 'Rendah – Menengah Rendah', notes: 'Cocok untuk kedai kopi, kafe, & roastery ritel.' },
  { code: '47221', title: 'Perdagangan Eceran Minuman', risk: 'Rendah', notes: 'Penjualan biji kopi kemasan dan minuman siap saji.' },
  { code: '62019', title: 'Aktivitas Pemrograman Komputer Lainnya', risk: 'Rendah', notes: 'Pengembangan aplikasi SaaS, web, & sistem IT kustom.' },
  { code: '70209', title: 'Aktivitas Konsultasi Manajemen Lainnya', risk: 'Rendah', notes: 'Jasa konsultasi bisnis, strategi, dan pendampingan UMKM.' },
  { code: '47911', title: 'Perdagangan Eceran Melalui Media untuk Komoditi Makanan & Minuman', risk: 'Rendah', notes: 'E-commerce, toko online, dan penjualan marketplace.' },
  { code: '73100', title: 'Periklanan (Advertising Agency)', risk: 'Rendah', notes: 'Agensi kreatif, digital marketing, & manajemen kampanye.' },
  { code: '41011', title: 'Konstruksi Gedung Hunian', risk: 'Menengah Tinggi', notes: 'Memerlukan Sertifikat Badan Usaha (SBU) Jasa Konstruksi.' },
  { code: '82301', title: 'Penyelenggaraan Pertemuan, Perjalanan Insentif, Konferensi & Pameran (MICE)', risk: 'Menengah Rendah', notes: 'Event organizer & penyelenggaraan pameran bisnis.' },
];

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'perubahan-pmdn-menjadi-pma',
    title: 'Perubahan PMDN Menjadi PMA, Bagaimana Syarat & Prosesnya?',
    category: 'Legalitas PT',
    date: '2 Des 2025',
    readTime: '4 menit baca',
    author: 'Tim Legal EasyLegal',
    excerpt:
      'Masuknya pemodal asing ke PT lokal menuntut penyesuaian status badan hukum dari PMDN ke PMA. Simak syarat modal Rp 10 miliar, dokumen RUPS, dan alur resmi OSS RBA.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBjpMAXOit7a0INLVtHKy0MOulu-7doIBxYjKVV_S8Nvg9PJWKqXNEWnm1p8zeCZ6SN9DztfNA9AY1B8359JzA8-txBwrfnOHIEGFqoHruGK84O4ZA9IEjV8U3KqF1ESWiR4wOmE4TxjulEs0g2t1C6Wddbpjx82WHWH6T1IFs-99xFP5YqQUEg65N0wfRKkqvzIOoSXicvC3DteVE0B1Px-5p2zW4NlPXLyGG2z2A',
    alt: 'Perubahan PMDN Menjadi PMA',
    featured: true,
    sections: [
      {
        id: 'syarat-modal',
        heading: '1. Syarat & Ketentuan Modal Minimal',
        paragraphs: [
          'Ketika investor asing masuk dan membeli sebagian atau seluruh saham sebuah perusahaan lokal (Penanaman Modal Dalam Negeri / PMDN), maka status perseroan wajib disesuaikan menjadi Penanaman Modal Asing (PMA) sesuai Peraturan BKPM No. 4 Tahun 2021.',
          'Hal krusial yang wajib diperhatikan sebelum menyetujui transaksi ini adalah ketentuan nilai investasi dan struktur permodalan yang jauh lebih tinggi dibandingkan PT lokal biasa.',
        ],
        bullets: [
          {
            label: 'Total Investasi > Rp 10 Miliar',
            text: 'Wajib memiliki nilai rencana investasi di luar tanah dan bangunan per bidang usaha (5 digit KBLI) per lokasi proyek.',
          },
          {
            label: 'Modal Disetor Minimal Rp 10 Miliar',
            text: 'Berdasarkan peraturan terbaru BKPM, modal ditempatkan dan disetor minimal sebesar Rp 10.000.000.000 (sepuluh miliar rupiah).',
          },
          {
            label: 'Kesesuaian Daftar Bidang Usaha (DNI)',
            text: 'Memastikan KBLI perusahaan tidak termasuk sektor yang tertutup bagi kepemilikan modal asing atau memenuhi batasan persentase maksimal.',
          },
        ],
      },
      {
        id: 'dokumen-diperlukan',
        heading: '2. Dokumen yang Diperlukan',
        paragraphs: [
          'Persiapan administrasi yang rapi akan mempercepat proses pengesahan akta notaris dan migrasi sistem di OSS RBA.',
        ],
        bullets: [
          {
            label: 'Identitas Pemegang Saham Baru',
            text: 'Paspor (WNA) yang masih berlaku, atau Akta Pendirian, SK, serta surat kuasa jika investor asing berbadan hukum perusahaan (Korporasi Asing).',
          },
          {
            label: 'Akta & SK Terakhir PT PMDN',
            text: 'Bundel akta pendirian beserta seluruh akta perubahan berikut SK pengesahan dari Ditjen AHU Kemenkumham.',
          },
          {
            label: 'Bukti Setoran Modal / Laporan Keuangan',
            text: 'Bukti transaksi jual beli saham dan surat pernyataan kesanggupan penyetoran modal sesuai porsi PMA.',
          },
          {
            label: 'Laporan LKPM Periode Terakhir',
            text: 'Memastikan kepatuhan pelaporan kegiatan penanaman modal sebelumnya berstatus aktif tanpa sanksi pembekuan.',
          },
        ],
      },
      {
        id: 'alur-proses',
        heading: '3. Alur Proses Resmi',
        paragraphs: [
          'Perubahan status PT dari PMDN menjadi PMA dilakukan secara terintegrasi antara Notaris Rekanan, Sistem AHU Kemenkumham, dan Sistem OSS RBA BKPM.',
        ],
        steps: [
          {
            step: 1,
            title: 'Pelaksanaan RUPS & Akta Perubahan',
            detail:
              'Pemegang saham menggelar Rapat Umum Pemegang Saham (RUPS) untuk menyetujui pengalihan saham dan perubahan status perusahaan menjadi PT PMA di hadapan Notaris.',
          },
          {
            step: 2,
            title: 'Pengesahan di AHU Kemenkumham',
            detail:
              'Notaris mendaftarkan Akta Perubahan Anggaran Dasar melalui sistem SABH Ditjen AHU untuk mendapatkan Surat Keputusan Persetujuan Perubahan.',
          },
          {
            step: 3,
            title: 'Pembaruan Data di OSS RBA',
            detail:
              'Melakukan penyesuaian profil badan usaha, struktur modal, serta data pemegang saham asing pada sistem OSS Berbasis Risiko.',
          },
          {
            step: 4,
            title: 'Penerbitan NIB & Izin Terbaru',
            detail:
              'Sistem OSS RBA menerbitkan NIB baru dengan status penanaman modal PMA beserta sertifikat standar sesuai tingkat risiko KBLI.',
          },
        ],
      },
    ],
    legalTip: {
      title: 'Catatan Praktis Tim Legal EasyLegal',
      content:
        'Hindari mengalihkan saham ke pihak asing sebelum mengecek ketentuan batasan kepemilikan modal pada Peraturan Presiden No. 49 Tahun 2021. Kesalahan pemilihan KBLI dapat mengakibatkan pemblokiran NIB di sistem OSS RBA.',
    },
  },
  {
    slug: 'pt-perorangan-solusi-umkm',
    title: 'PT Perorangan Solusi UMKM Supaya Lebih Profesional',
    category: 'Legalitas PT',
    date: '1 Des 2025',
    readTime: '5 menit baca',
    author: 'Tim Legal EasyLegal',
    excerpt:
      'Pelaku usaha mikro dan kecil kini bisa memiliki badan hukum resmi cukup dengan 1 pendiri tanpa akta notaris. Pelajari syarat, keunggulan pajak, dan cara daftarnya.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCzfvLfR0c9RZhP54iT7Hbf8XTdsX9WjRvj3FXDuLPXEQje_fENw_irPudMe99id141McLXv6QzPU5XutFqxae_UL86Jpo4JBIfPbqB8HC77Ahf7nIuitDMJfrm34JRnWujZFC3a536zQoRboWxv5-wOuyPh1W_e4Mw9-WahmFAJGjXQcm16vY0A9jHyQuNQtVYJgp2cX1KAhzgKJtwii-OkUOuR-HoEdlqvicd5YU',
    alt: 'PT Perorangan Solusi UMKM',
    sections: [
      {
        id: 'syarat-modal',
        heading: '1. Pengertian & Kriteria PT Perorangan',
        paragraphs: [
          'PT Perorangan adalah badan hukum perseroan terbatas yang didirikan oleh cukup 1 orang Warga Negara Indonesia (WNI) yang memenuhi kriteria Usaha Mikro dan Kecil (UMK) sesuai UU Cipta Kerja.',
          'Dengan adanya pemisahan harta kekayaan pribadi dan perusahaan, pelaku UMKM lebih terlindungi dari risiko bisnis dan lebih dipercaya saat mengajukan pembiayaan perbankan maupun tender B2B.',
        ],
        bullets: [
          { label: 'Pendiri Tunggal WNI', text: 'Minimal berusia 17 tahun, cakap hukum, dan memiliki e-KTP serta NPWP aktif.' },
          { label: 'Tanpa Akta Notaris', text: 'Pendirian cukup melalui Surat Pernyataan Pendirian secara elektronik di Ditjen AHU Kemenkumham.' },
          { label: 'Batas Omzet UMK', text: 'Diperuntukkan bagi usaha dengan modal atau kekayaan bersih maksimal Rp 5 miliar (tidak termasuk tanah dan bangunan).' },
        ],
      },
      {
        id: 'alur-proses',
        heading: '2. Langkah Pendirian PT Perorangan',
        paragraphs: ['Proses pendaftaran PT Perorangan melalui EasyLegal berlangsung ringkas dan 100% online.'],
        steps: [
          { step: 1, title: 'Verifikasi Nama PT', detail: 'Memastikan 3 kata nama PT Perorangan belum digunakan di sistem AHU.' },
          { step: 2, title: 'Pernyataan Pendirian & Sertifikat AHU', detail: 'Penerbitan Sertifikat Pendaftaran Pendirian Badan Hukum resmi dari Kemenkumham.' },
          { step: 3, title: 'NPWP Badan & NIB OSS', detail: 'Aktivasi NPWP perusahaan dan penerbitan Nomor Induk Berusaha berbasis risiko.' },
        ],
      },
    ],
    legalTip: {
      title: 'Tips Naik Kelas ke PT Biasa',
      content:
        'Apabila di kemudian hari bisnis Anda tumbuh melampaui omzet UMK atau ada investor baru yang bergabung, PT Perorangan dapat ditingkatkan statusnya menjadi PT Persekutuan Modal melalui Akta Notaris.',
    },
  },
  {
    slug: 'panduan-memilih-badan-usaha',
    title: 'Panduan Praktis Memilih Badan Usaha untuk Bisnis Baru',
    category: 'Pajak & UMKM',
    date: '30 Nov 2025',
    readTime: '5 menit baca',
    author: 'Tim Legal EasyLegal',
    excerpt:
      'Bingung menentukan apakah bisnis Anda lebih cocok menggunakan PT, PT Perorangan, atau CV? Bandingkan aspek modal, tanggung jawab aset pribadi, dan pajak.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDoBvpa6_k_L8VqdOlEchZXbFqhS5WOaliuDalq_rxWOKUsSSN5UdhLVgY7U6bTI0IIfrv-BRcf61wiRA-uksmsDc5zAsMSS0vFTNlhUZdlirz3EUcspTDqwr5yQgqZTlI0DU38_ukz3czpnylDmC6qas7Ty2AJNigMXDWaCyDhR8S1g-kL_OpXLXl6b_D97251npdyXEmwNBAfAvrMPO9hP8ja3AgBxEoJN7pxIRA',
    alt: 'Panduan Memilih Badan Usaha',
    sections: [
      {
        id: 'perbandingan',
        heading: '1. Membandingkan PT, CV, dan PT Perorangan',
        paragraphs: [
          'Memilih bentuk badan usaha yang tepat sejak awal menghindarkan bisnis Anda dari biaya perubahan akta yang mahal di masa depan.',
        ],
        bullets: [
          { label: 'PT (Persekutuan Modal)', text: 'Berbadan hukum, aset pribadi terpisah total, minimal 2 pendiri, cocok untuk skala menengah-besar & tender.' },
          { label: 'CV (Commanditaire Vennootschap)', text: 'Bukan badan hukum, tidak ada pemisahan harta untuk sekutu aktif, biaya pendirian ekonomis, populer untuk perdagangan.' },
          { label: 'PT Perorangan', text: 'Berbadan hukum dengan 1 pemilik tunggal, khusus skala mikro & kecil.' },
        ],
      },
    ],
    legalTip: {
      title: 'Rekomendasi Konsultan EasyLegal',
      content:
        'Jika bisnis Anda berencana menggalang dana investor, mengimpor barang, atau mengikuti tender pemerintah bernilai besar, langsung dirikan PT Persekutuan Modal sejak awal.',
    },
  },
  {
    slug: 'cara-mengubah-pt-pma-ke-pmdn',
    title: 'Cara Mengubah PT PMA ke PT PMDN: Panduan & Dasar Hukumnya',
    category: 'PT PMA',
    date: '23 Nov 2025',
    readTime: '2 menit baca',
    author: 'Tim Legal EasyLegal',
    excerpt:
      'Ketika seluruh saham asing diakuisisi oleh investor lokal (WNI/PT Lokal), perusahaan perlu melakukan konversi status kembali menjadi PT PMDN di AHU dan OSS RBA.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDYprMwG5pjJ6LPdEPv1ILMW404lnp-110xsYlu2FryGSMoGzCn4o1e8BzARlHbTqfuvNHZmTHij1zJKPpMDTcJnTI8ui2Wn-zB55QS3_Xpt50fQ0_cdrjXEUfWNZyF0StXevVuDRiM1g-_7no7sJyYfpFcgmfxBUN4vH8RyKHcOYLC41sVb0JG8exKXuamEXDioygp1BVbuJS7oBRkVi_aP-63yKGsS-AZPHiTsjQ',
    alt: 'Cara Mengubah PT PMA ke PT PMDN',
    sections: [
      {
        id: 'syarat-modal',
        heading: '1. Syarat Pelepasan Saham Asing ke Lokal',
        paragraphs: [
          'Konversi dari PT PMA menjadi PT PMDN terjadi apabila 100% komposisi pemegang saham perseroan beralih kepada Warga Negara Indonesia atau badan hukum Indonesia.',
        ],
        bullets: [
          { label: 'Akta Jual Beli Saham (AJB)', text: 'Pengalihan seluruh porsi saham asing kepada pemegang saham WNI/PT lokal di hadapan Notaris.' },
          { label: 'Penyelesaian Kewajiban LKPM', text: 'Seluruh laporan realisasi investasi periode berjalan wajib telah disetujui sebelum migrasi status.' },
        ],
      },
    ],
    legalTip: {
      title: 'Catatan Transisi KITAS',
      content:
        'Pastikan status KITAS Investor milik eks pemegang saham asing segera disesuaikan atau dilaporkan pencabutannya (EPO) setelah akta perubahan disahkan Kemenkumham.',
    },
  },
  {
    slug: 'sektor-usaha-terbuka-pt-pma',
    title: 'Sektor Usaha Terbuka Untuk PT PMA dan Daftar Negatif Investasi',
    category: 'PT PMA',
    date: '20 Nov 2025',
    readTime: '3 menit baca',
    author: 'Tim Legal EasyLegal',
    excerpt:
      'Kenali klasifikasi bidang usaha prioritas, bidang usaha kemitraan UMKM, dan batasan kepemilikan saham asing berdasarkan Perpres Daftar Positif Investasi.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC7vaG_Ju8UqICMgD5Xf0vHMdK_a-0r32Q7stBvxL0i4zHPhcvBa4VqJ8RDRLrT8u4IFyZlP8WTW1f41BoF4HQB-6WruCWnoAXWlOzA4uKKVqAvBWa-1xteBlM26tdvScKK72QbUo7SmJAF3EdMZgbrsPaluNTXux6HOJ75DIQwHOgeh8Iye7_LPil0_1q5JEpBlVWGv2V-k19nvx-DUSgc8YuZQToSuT8syCa3KfxBV-Gj4Fufv5Jx',
    alt: 'Sektor Usaha Terbuka Untuk PT PMA',
    sections: [
      {
        id: 'daftar-positif',
        heading: '1. Klasifikasi Bidang Usaha Investasi',
        paragraphs: [
          'Sejak berlakunya Perpres No. 10 Tahun 2021 jo. Perpres No. 49 Tahun 2021, sebagian besar sektor ekonomi Indonesia kini terbuka 100% untuk investasi asing.',
        ],
        bullets: [
          { label: 'Bidang Usaha Prioritas', text: 'Mendapat fasilitas tax holiday, tax allowance, atau pembebasan bea masuk.' },
          { label: 'Bidang Usaha Kemitraan UMKM', text: 'Bidang usaha tertentu yang mewajibkan kolaborasi rantai pasok dengan pelaku UMKM nasional.' },
          { label: 'Bidang Usaha Tertutup', text: 'Hanya 6 bidang yang dilarang mutlak oleh undang-undang.' },
        ],
      },
    ],
    legalTip: {
      title: 'Validasi KBLI Sebelum Pendirian',
      content:
        'Selalu gunakan tool Cek KBLI 2025 EasyLegal atau konsultasikan langsung KBLI target Anda untuk memastikan status kepemilikan asing sebelum menyusun akta.',
    },
  },
  {
    slug: 'cara-cek-dan-daftar-merek-djki',
    title: 'Cara Cek & Daftar Merek Dagang di DJKI Agar Tidak Ditolak',
    category: 'Merek & HKI',
    date: '15 Nov 2025',
    readTime: '6 menit baca',
    author: 'Tim Legal EasyLegal',
    excerpt:
      'Banyak pengajuan merek ditolak DJKI karena memiliki persamaan pada pokoknya. Pelajari strategi penelusuran kelas merek dan cara mengantisipasi usul tolak.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCfimpOTwd2dXr3pHd_zoYnEHQ9BeQBB8e60UTBpFzW3WSKVpYBRzrek6cy8NjEMvk-abBNE6Mjb_Z9m5bLdZwlN10IIBbnZv6mLjjsPt2Qjywf4Npj7LTNMN-wbzTQTNXsbMJ4lXvYxef9DYHSo9KKzPc4cJCTEM4p5GDGOuJiXMbvexPYgfGc5btY4IjpOLPaXuwIkvue5rGblmY8Kn-WuA1hhUz-zHbTC8KZVq3AWd7Nvr99zSTr',
    alt: 'Cara Cek dan Daftar Merek Dagang di DJKI',
    sections: [
      {
        id: 'penelusuran-merek',
        heading: '1. Pentingnya Penelusuran Merek (Brand Screening)',
        paragraphs: [
          'Prinsip pendaftaran merek di Indonesia menganut asas First to File — siapa yang mendaftarkan lebih dahulu akan memperoleh hak eksklusif atas merek tersebut.',
        ],
        bullets: [
          { label: 'Persamaan Pada Pokoknya', text: 'Penilaian mencakup kesamaan bunyi pengucapan, tampilan visual logo, maupun arti kata.' },
          { label: 'Ketepatan Kelas Merek (Nice Classification)', text: 'Terdapat 45 kelas barang dan jasa; memilih kelas yang tepat menentukan kekuatan perlindungan hukum brand Anda.' },
        ],
      },
    ],
    legalTip: {
      title: 'Gunakan Screening AI Sebelum Submit',
      content:
        'EasyLegal melakukan analisa kemiripan fonetik dan visual secara mendalam di pangkalan data DJKI sebelum mengajukan permohonan agar peluang lolos sertifikat jauh lebih tinggi.',
    },
  },
  {
    slug: 'panduan-lengkap-kbli-2025',
    title: 'Panduan Lengkap Memilih Kode KBLI 2025 yang Tepat',
    category: 'Perizinan OSS',
    date: '10 Nov 2025',
    readTime: '4 menit baca',
    author: 'Tim Legal EasyLegal',
    excerpt:
      'Pemilihan kode KBLI pada akta pendirian PT menentukan tingkat risiko perizinan usaha di OSS RBA. Hindari salah pilih KBLI agar izin operasional cepat terbit.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVeh6CTzw-W5YuzqxkB9xG7fJ437kKaDT45gCCZ7o0_Ybx2l9_Nttlf1EJB5OucScEaQkAEuDY_zlOXQEPDs-EhTHpkSpgQxM7soafjLcOV7ZB-J7FkuF8aXNUgLzNQUyEuqzXYOA3p58q9z8PCeYcUCuLjyYXtc8c2g3pt6Q66k4d8qePxhso0wJrWNEzHjAXhJEesmdGiq-YU2Y5pa2zXlzEbPwOoJDUBCltfWQ5mWa8FnP5R9WI',
    alt: 'Panduan Lengkap Memilih Kode KBLI 2025',
    sections: [
      {
        id: 'tips-kbli',
        heading: '1. Dampak Kode KBLI terhadap Risiko Usaha',
        paragraphs: [
          'Sistem OSS RBA mengklasifikasikan setiap KBLI ke dalam empat tingkat risiko: Rendah, Menengah Rendah, Menengah Tinggi, dan Tinggi.',
        ],
        bullets: [
          { label: 'Risiko Rendah', text: 'Cukup mengantongi NIB untuk langsung beroperasi secara legal.' },
          { label: 'Risiko Menengah Tinggi / Tinggi', text: 'Memerlukan verifikasi Sertifikat Standar atau Izin Usaha dari kementerian/dinas terkait sebelum beroperasi komersial.' },
        ],
      },
    ],
    legalTip: {
      title: 'Batasi Kombinasi KBLI yang Terlalu Kontradiktif',
      content:
        'Meskipun paket EasyLegal memfasilitasi hingga 20 KBLI, pilihlah kode usaha yang relevan dan tidak memicu kewajiban verifikasi teknis yang tidak diperlukan.',
    },
  },
];
