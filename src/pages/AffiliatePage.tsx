import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgePercent,
  Banknote,
  Check,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Megaphone,
  MessageCircle,
  Repeat,
  Send,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AFFILIATE_FAQS, BRAND_IMAGES } from '../data/easylegalData';

export const AffiliatePage: React.FC = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<'tanpa-diskon' | 'diskon-klien'>(
    'tanpa-diskon'
  );
  const [nama, setNama] = useState('');
  const [noWa, setNoWa] = useState('');
  const [noRekening, setNoRekening] = useState('');
  const [bankName, setBankName] = useState('BCA');
  const [npwp, setNpwp] = useState('');
  const [alamatKtp, setAlamatKtp] = useState('');
  const [alamatDomisili, setAlamatDomisili] = useState('');
  const [ktpFileName, setKtpFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleChooseStrategy = (strategy: 'tanpa-diskon' | 'diskon-klien') => {
    setSelectedStrategy(strategy);
    const el = document.getElementById('daftar-mitra');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitAffiliate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !noWa.trim() || !noRekening.trim()) return;
    setSubmitted(true);
  };

  const generatedCode =
    selectedStrategy === 'tanpa-diskon'
      ? `EL${(nama.trim().replace(/[^a-zA-Z]/g, '').slice(0, 3) || 'MIT').toUpperCase()}001`
      : `EL${(nama.trim().replace(/[^a-zA-Z]/g, '').slice(0, 3) || 'MIT').toUpperCase()}001D20`;

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-slate-900 pt-32 pb-20 lg:pt-36 lg:pb-24 text-white overflow-hidden">
        <ImageWithFallback
          src={BRAND_IMAGES.heroCorporateTeam}
          alt="Gedung Korporat EasyLegal"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131b2e]/95 via-[#20100d]/85 to-[#6f0000]/80" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border bg-white/10 text-white border-white/25 backdrop-blur-sm">
              <Megaphone className="w-3.5 h-3.5 text-amber-300" />
              <span>EASYLEGAL AFFILIATE PROGRAM 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Kemitraan Legalitas Resmi, Komisi Nyata Hingga 10%.
            </h1>

            <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Rekomendasikan layanan pendirian PT, merek dagang, hingga Virtual Office EasyLegal
              kepada jaringan bisnis Anda dan raih komisi berulang seumur hidup tanpa target maupun
              biaya pendaftaran.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#daftar-mitra"
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg transition"
              >
                <span>Daftar Mitra Gratis</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#skema-kode"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/25 backdrop-blur-sm transition"
              >
                <span>Pelajari Skema Komisi</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Stats Strip */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-8 -mt-8 sm:-mt-10 mb-6">
        <div className="rounded-2xl shadow-xl border py-6 px-4 sm:px-8 bg-[#990202] border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x text-center divide-white/20">
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                10%
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Komisi Maksimal
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                H+3
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Pencairan Cepat
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                13.000+
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Klien Aktif
              </span>
            </div>
            <div className="px-4 py-2 flex flex-col justify-center items-center">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Seumur Hidup
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 text-white/85">
                Atribusi Repeat Order
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 6 Benefit Cards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              KEUNTUNGAN MITRA RESMI
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              Keuntungan Gabung Affiliate Program
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Dirancang khusus untuk konsultan, agensi, komunitas bisnis, hingga profesional yang
              ingin menambah pemasukan transparan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BadgePercent,
                title: 'Komisi Hingga 10% Tanpa Batas',
                desc: 'Dapatkan komisi kompetitif dari setiap transaksi pendirian PT, CV, pendaftaran merek, hingga Virtual Office tanpa batas plafon.',
              },
              {
                icon: Banknote,
                title: 'Pencairan Cepat Maksimal H+3',
                desc: 'Komisi langsung ditransfer ke rekening bank Anda maksimal 3 hari kerja setelah klien melunasi pembayaran.',
              },
              {
                icon: Repeat,
                title: 'Lifetime Repeat Order',
                desc: 'Setiap klien yang Anda rekomendasikan tetap menghasilkan komisi saat mereka memesan layanan tambahan di masa depan.',
              },
              {
                icon: ShieldCheck,
                title: '100% Gratis & Bebas Target',
                desc: 'Tanpa biaya pendaftaran, tanpa deposit, dan tanpa target bulanan yang membebani aktivitas utama Anda.',
              },
              {
                icon: Award,
                title: 'Kredibilitas 13.000+ Klien',
                desc: 'Mudah meyakinkan calon klien karena EasyLegal terakreditasi ISO 9001, ISO 27001, dan memiliki 3 kantor fisik.',
              },
              {
                icon: FileCheck2,
                title: 'Materi Promosi & Pendampingan',
                desc: 'Tersedia kit katalog harga, materi edukasi legal siap bagikan, dan tim CS khusus penanganan prospek mitra.',
              },
            ].map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-soft hover:shadow-card-hover transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2 Strategy Flexibility Cards */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/80" id="skema-kode">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              FLEKSIBILITAS KODE MITRA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Satu kode resmi, dua pilihan strategi benefit.
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Sesuaikan pendekatan penawaran Anda untuk memaksimalkan komisi penuh atau memberikan
              insentif diskon langsung ke klien.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Strategy 1 */}
            <div
              className={`bg-white rounded-3xl p-7 border-2 transition shadow-soft flex flex-col justify-between ${
                selectedStrategy === 'tanpa-diskon' ? 'border-brand' : 'border-slate-200'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold bg-brand-light text-brand px-3 py-1 rounded-full">
                    KOMISI 100% PENUH
                  </span>
                  <code className="text-xs font-bold bg-slate-900 text-white px-3 py-1 rounded-lg">
                    Contoh: ELHAW001
                  </code>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">Kode Tanpa Diskon</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Mitra menerima <strong>100% komisi penuh</strong> sesuai tarif program, sementara
                  klien tetap mendapatkan nilai tambah eksklusif dari EasyLegal.
                </p>
                <ul className="space-y-2 text-xs text-slate-700 pt-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Komisi mitra diterima utuh 100% (contoh: Rp 399.900)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Klien mendapat Bonus Ruang Meeting 5 Jam/Bulan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Klien mendapat Bonus Layanan Resepsionis 3 Bulan</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => handleChooseStrategy('tanpa-diskon')}
                className="mt-6 w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-3 px-4 rounded-xl transition cursor-pointer"
              >
                Pilih Strategi Kode Tanpa Diskon
              </button>
            </div>

            {/* Strategy 2 */}
            <div
              className={`bg-white rounded-3xl p-7 border-2 transition shadow-soft flex flex-col justify-between ${
                selectedStrategy === 'diskon-klien' ? 'border-brand' : 'border-slate-200'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold bg-amber-500/15 text-amber-800 px-3 py-1 rounded-full">
                    CONVERSION BOOSTER
                  </span>
                  <code className="text-xs font-bold bg-slate-900 text-white px-3 py-1 rounded-lg">
                    Contoh: ELHAW001D20
                  </code>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Kode Diskon Klien (D10 / D20)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Alokasikan <strong>10% atau 20% dari porsi komisi Anda</strong> sebagai diskon
                  harga langsung untuk mempercepat closing prospek.
                </p>
                <ul className="space-y-2 text-xs text-slate-700 pt-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Contoh komisi Rp 399.900 dengan kode D20:</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Diskon harga untuk klien: Rp 79.980</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Sisa komisi bersih untuk mitra: Rp 319.920 (sebelum PPh)</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => handleChooseStrategy('diskon-klien')}
                className="mt-6 w-full bg-slate-900 hover:bg-brand text-white text-xs font-bold py-3 px-4 rounded-xl transition cursor-pointer"
              >
                Pilih Strategi Kode Diskon Klien
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Alur Sederhana */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              ALUR SEDERHANA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Lima langkah mudah memulai kemitraan.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                num: '01',
                title: 'Daftar Gratis',
                desc: 'Isi formulir data diri & rekening pencairan di bawah ini.',
              },
              {
                num: '02',
                title: 'Terima Kode',
                desc: 'Dapatkan kode unik resmi mitra & materi promosi via WhatsApp.',
              },
              {
                num: '03',
                title: 'Rekomendasikan',
                desc: 'Bagikan kode unik kepada relasi bisnis, klien, atau komunitas.',
              },
              {
                num: '04',
                title: 'Klien Order',
                desc: 'Klien menyebutkan kode mitra di awal chat konsultasi EasyLegal.',
              },
              {
                num: '05',
                title: 'Komisi Cair',
                desc: 'Komisi ditransfer otomatis maks. H+3 setelah pelunasan klien.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-brand text-white font-extrabold text-sm flex items-center justify-center mb-4">
                  {step.num}
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-1.5">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/80" id="daftar-mitra">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              FORMULIR KEMITRAAN 2026
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Mulai dari jaringan yang Anda miliki.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Lengkapi data calon mitra resmi di bawah ini untuk penerbitan kode affiliate Anda.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-xl">
            <h3 className="text-lg font-extrabold text-slate-900 mb-6 pb-3 border-b border-slate-100">
              Data calon mitra
            </h3>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900">
                      Pendaftaran Mitra Affiliate Berhasil Dikirim!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                      Selamat bergabung <strong>{nama}</strong>! Estimasi kode mitra Anda:{' '}
                      <code className="bg-slate-900 text-white px-2.5 py-0.5 rounded font-bold">
                        {generatedCode}
                      </code>{' '}
                      (Strategi:{' '}
                      <strong>
                        {selectedStrategy === 'tanpa-diskon'
                          ? 'Komisi 100% Tanpa Diskon'
                          : 'Kode Diskon Klien D20'}
                      </strong>
                      ). Tim kemitraan kami akan memverifikasi data dan mengirimkan Starter Kit ke
                      WhatsApp <strong>{noWa}</strong>.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/62817770048?text=${encodeURIComponent(
                      `Halo Tim Affiliate EasyLegal, saya ${nama} (${noWa}) baru saja mendaftar sebagai mitra dengan pilihan strategi ${selectedStrategy} (Rekening: ${bankName} ${noRekening}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Konfirmasi Aktivasi via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-slate-600 hover:text-brand px-4 py-2.5 rounded-xl border border-slate-200 bg-white transition cursor-pointer"
                  >
                    Ubah Data Pendaftaran
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitAffiliate} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Nama Lengkap Sesuai KTP*
                    </label>
                    <input
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Contoh: Raka Pratama"
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      No. WhatsApp Aktif*
                    </label>
                    <input
                      type="tel"
                      required
                      value={noWa}
                      onChange={(e) => setNoWa(e.target.value)}
                      placeholder="0812-xxxx-xxxx"
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Nama Bank*
                    </label>
                    <select
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 bg-white focus:outline-none focus:border-brand"
                    >
                      <option value="BCA">BCA</option>
                      <option value="Mandiri">Bank Mandiri</option>
                      <option value="BRI">BRI</option>
                      <option value="BNI">BNI</option>
                      <option value="BSI">BSI</option>
                      <option value="OCBC">OCBC</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      No. Rekening Pencairan*
                    </label>
                    <input
                      type="text"
                      required
                      value={noRekening}
                      onChange={(e) => setNoRekening(e.target.value)}
                      placeholder="Nomor rekening atas nama sendiri"
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Nomor NPWP (Opsional)
                    </label>
                    <input
                      type="text"
                      value={npwp}
                      onChange={(e) => setNpwp(e.target.value)}
                      placeholder="15 atau 16 digit (NIK)"
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Strategi Kode Affiliate Pilihan*
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedStrategy('tanpa-diskon')}
                      className={`p-3 rounded-xl border text-left text-xs transition cursor-pointer ${
                        selectedStrategy === 'tanpa-diskon'
                          ? 'border-brand bg-brand-light font-bold text-slate-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Kode Tanpa Diskon (Komisi 100% Utuh)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedStrategy('diskon-klien')}
                      className={`p-3 rounded-xl border text-left text-xs transition cursor-pointer ${
                        selectedStrategy === 'diskon-klien'
                          ? 'border-brand bg-brand-light font-bold text-slate-900'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Kode Diskon Klien (D10 / D20 Conversion)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Alamat Sesuai KTP*
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={alamatKtp}
                      onChange={(e) => setAlamatKtp(e.target.value)}
                      placeholder="Alamat lengkap sesuai e-KTP..."
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Alamat Domisili Saat Ini*
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={alamatDomisili}
                      onChange={(e) => setAlamatDomisili(e.target.value)}
                      placeholder="Alamat domisili saat ini..."
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Unggah Foto KTP (Untuk Verifikasi Bukti Potong Pajak PPh)
                  </label>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-brand rounded-2xl p-5 cursor-pointer bg-slate-50/70 transition">
                    <Upload className="w-5 h-5 text-brand mb-2" />
                    <span className="text-xs font-bold text-slate-700">
                      {ktpFileName
                        ? `Terpilih: ${ktpFileName}`
                        : 'Klik untuk memilih foto e-KTP (JPG/PNG/PDF, maks. 5MB)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setKtpFileName(file.name);
                      }}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand hover:bg-brand-hover text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Daftar &amp; Terbitkan Kode Affiliate</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Affiliate FAQ */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-brand uppercase tracking-wider block">
              FAQ KEMITRAAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Pertanyaan seputar program affiliate 2026.
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2">
              Pelajari skema komisi, aturan repeat order seumur hidup, dan ketentuan pencairan dana.
            </p>
          </div>

          <div className="space-y-4">
            {AFFILIATE_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.question}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center text-left font-bold text-sm sm:text-base text-slate-900 gap-4 cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3 pt-3 border-t border-slate-200/70">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-14 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div
            className="rounded-3xl p-8 sm:p-12 text-white text-center shadow-2xl"
            style={{
              background:
                'radial-gradient(circle at 85% 15%, rgb(111, 0, 0) 0%, rgb(45, 1, 1) 60%, rgb(19, 27, 46) 100%)',
            }}
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
              Siap Menghasilkan Bersama Ekosistem EasyLegal?
            </h2>
            <p className="text-xs sm:text-sm text-white/80 max-w-2xl mx-auto mb-6 leading-relaxed">
              Bergabung sekarang secara gratis dan mulai ubah jaringan bisnis Anda menjadi sumber
              komisi legalitas resmi yang berkelanjutan.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#daftar-mitra"
                className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow transition"
              >
                Daftar Mitra Sekarang
              </a>
              <a
                href="https://wa.me/62817770048?text=Halo%20EasyLegal%2C%20saya%20ingin%20bertanya%20tentang%20Program%20Affiliate%202026."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl border border-white/25 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Tim Partnership</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
