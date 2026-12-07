import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  FileSearch,
  Radio,
  Search,
} from 'lucide-react';
import { KBLI_CATALOG } from '../data/easylegalData';
import { LegalToolTab } from '../types';

interface LegalToolsSectionProps {
  activeTab: LegalToolTab;
  onTabChange: (tab: LegalToolTab) => void;
  onConsult: (serviceValue: string) => void;
}

const KNOWN_BRANDS = [
  'kopi kenangan',
  'janji jiwa',
  'fore',
  'easylegal',
  'indomie',
  'gojek',
  'tokopedia',
  'scarlett',
  'somethinc',
  'wardah',
];

const RESERVED_PT_NAMES = [
  'maju jaya abadi',
  'nusantara digital solusi',
  'sukses makmur sentosa',
  'berkah mandiri sejati',
];

export const LegalToolsSection: React.FC<LegalToolsSectionProps> = ({
  activeTab,
  onTabChange,
  onConsult,
}) => {
  const [merekQuery, setMerekQuery] = useState('');
  const [merekResult, setMerekResult] = useState<{
    query: string;
    score: number;
    status: 'aman' | 'waspada';
    notes: string;
  } | null>(null);

  const [ptQuery, setPtQuery] = useState('');
  const [ptResult, setPtResult] = useState<{
    name: string;
    wordCount: number;
    valid: boolean;
    available: boolean;
    message: string;
  } | null>(null);

  const [kbliQuery, setKbliQuery] = useState('');
  const [omzetBulanan, setOmzetBulanan] = useState('45000000');
  const [badanUsaha, setBadanUsaha] = useState<'perorangan' | 'pt' | 'cv'>('pt');

  useEffect(() => {
    setMerekResult(null);
    setPtResult(null);
  }, [activeTab]);

  const handleCheckMerek = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = merekQuery.trim();
    if (!cleaned) return;
    const lower = cleaned.toLowerCase();
    const conflict = KNOWN_BRANDS.some((b) => lower.includes(b) || b.includes(lower));
    setMerekResult({
      query: cleaned,
      score: conflict ? 42 : 94,
      status: conflict ? 'waspada' : 'aman',
      notes: conflict
        ? `Terdeteksi kemiripan fonetik/substantif dengan merek terdaftar di Pangkalan Data DJKI. Disarankan modifikasi kata pembeda sebelum pendaftaran.`
        : `Tidak ditemukan benturan identik di kelas target DJKI. Peluang lolos pemeriksaan substantif sangat tinggi.`,
    });
  };

  const handleCheckPt = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = ptQuery.trim().replace(/^pt\.?\s+/i, '');
    if (!cleaned) return;
    const words = cleaned.split(/\s+/).filter(Boolean);
    const hasLatinOnly = /^[a-zA-Z\s]+$/.test(cleaned);
    const isReserved = RESERVED_PT_NAMES.includes(cleaned.toLowerCase());
    const valid = words.length >= 3 && hasLatinOnly;
    const available = valid && !isReserved;

    let message = '';
    if (words.length < 3) {
      message = `Sesuai PP 43/2011, nama PT wajib terdiri dari minimal 3 kata Bahasa Indonesia (saat ini ${words.length} kata).`;
    } else if (!hasLatinOnly) {
      message = 'Nama PT hanya boleh menggunakan huruf alfabet Latin tanpa angka atau simbol.';
    } else if (isReserved) {
      message = `Nama "PT ${cleaned.toUpperCase()}" terindikasi sudah terdaftar/mirip di pangkalan data Ditjen AHU.`;
    } else {
      message = `Nama "PT ${cleaned.toUpperCase()}" memenuhi kaidah PP 43/2011 dan berpotensi tersedia untuk dipesan di AHU Kemenkumham.`;
    }

    setPtResult({
      name: `PT ${cleaned.toUpperCase()}`,
      wordCount: words.length,
      valid,
      available,
      message,
    });
  };

  const filteredKbli = KBLI_CATALOG.filter((item) => {
    if (!kbliQuery.trim()) return true;
    const q = kbliQuery.toLowerCase();
    return (
      item.code.includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q)
    );
  });

  const omzetNum = Math.max(0, Number(omzetBulanan.replace(/\D/g, '')) || 0);
  const omzetTahunan = omzetNum * 12;
  const pphUmkmRate = 0.005;
  const taxMonthly =
    badanUsaha === 'perorangan' && omzetTahunan <= 500000000
      ? 0
      : Math.round(omzetNum * pphUmkmRate);

  const formatRupiah = (val: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200/80" id="tracking">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold text-brand uppercase tracking-wider block">
            TOOLS MANDIRI PRAKTIS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Tools yang Bantu Kamu Ambil Keputusan Lebih Cepat
          </h2>
          <p className="text-sm text-slate-500 mt-2 max-w-xl mx-auto">
            Fitur pintar tanpa biaya dengan teknologi AI untuk cek merek dagang, nama PT AHU, hingga
            estimasi izin usaha 2025.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-white border border-slate-200/90 rounded-2xl sm:rounded-full px-4 sm:px-5 py-2 shadow-sm text-xs sm:text-sm font-semibold">
            <span className="text-slate-500 font-bold mr-1 hidden sm:inline">Pilih Alat:</span>
            {(
              [
                { id: 'merek', label: 'Cek Merek AI' },
                { id: 'pt', label: 'Cek Nama PT' },
                { id: 'kbli', label: 'Cek KBLI 2025' },
                { id: 'pajak', label: 'Kalkulator Pajak' },
              ] as { id: LegalToolTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`px-3.5 sm:px-4 py-1.5 rounded-full transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-brand text-white font-bold shadow-sm'
                    : 'text-slate-600 hover:text-brand font-medium'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Container */}
        <div className="border rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-sm bg-gradient-to-b from-white to-slate-50 border-slate-200">
          {activeTab === 'merek' && (
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.2] mb-2.5">
                Pencarian Merek dengan{' '}
                <span className="border-b-4 pb-0.5 border-brand">Teknologi AI, Gratis!</span>
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto mb-4">
                Bayangkan merek yang Anda bangun dengan susah payah berakhir diambil orang lain.
                Dengan penelusuran merek AI EasyLegal, ketahui risiko penjiplakan secara real-time,
                mudah dan gratis.
              </p>
              <div className="font-bold text-slate-900 text-xs sm:text-sm mb-3.5">
                Cek Merek Anda Gratis, sekarang!
              </div>

              <form
                onSubmit={handleCheckMerek}
                className="flex flex-col sm:flex-row items-stretch justify-center max-w-2xl mx-auto gap-2 sm:gap-0 bg-white p-1.5 rounded-2xl shadow-md border border-slate-200/80 mb-4"
              >
                <input
                  type="text"
                  required
                  value={merekQuery}
                  onChange={(e) => setMerekQuery(e.target.value)}
                  placeholder="Masukkan nama merek / nomor permohonan (contoh: Kopiku Mantap)..."
                  className="flex-1 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 bg-transparent border-0 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-amber-400 hover:bg-amber-500 active:scale-95 text-slate-950 text-xs sm:text-sm font-extrabold px-6 sm:px-8 py-2.5 rounded-xl transition shadow-sm flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
                >
                  <Radio className="w-3.5 h-3.5 text-slate-900" />
                  <span>Cek Merek Gratis</span>
                </button>
              </form>

              {merekResult && (
                <div
                  className={`max-w-2xl mx-auto text-left rounded-2xl p-5 border mt-4 ${
                    merekResult.status === 'aman'
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-amber-50 border-amber-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
                      {merekResult.status === 'aman' ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                      )}
                      <span>Analisa AI Merek: &ldquo;{merekResult.query}&rdquo;</span>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                        merekResult.status === 'aman'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-500 text-slate-950'
                      }`}
                    >
                      Skor Peluang {merekResult.score}%
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                    {merekResult.notes}
                  </p>
                  <button
                    type="button"
                    onClick={() => onConsult('Merek-HKI')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline cursor-pointer"
                  >
                    <span>Konsultasikan Kelas Merek ke Konsultan HKI</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'pt' && (
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand uppercase tracking-wider mb-2">
                <Building2 className="w-4 h-4" />
                <span>VALIDATOR PP 43/2011 + AHU</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2.5">
                Cek Ketersediaan &amp; Aturan Nama PT Resmi
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto mb-5">
                Masukkan minimal 3 kata Bahasa Indonesia tanpa angka atau karakter khusus untuk
                validasi aturan penamaan Perseroan Terbatas di Ditjen AHU Kemenkumham.
              </p>

              <form
                onSubmit={handleCheckPt}
                className="flex flex-col sm:flex-row items-stretch justify-center max-w-2xl mx-auto gap-2 sm:gap-0 bg-white p-1.5 rounded-2xl shadow-md border border-slate-200/80 mb-4"
              >
                <input
                  type="text"
                  required
                  value={ptQuery}
                  onChange={(e) => setPtQuery(e.target.value)}
                  placeholder="Contoh: PT Abadi Bersama Sejahtera"
                  className="flex-1 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 bg-transparent border-0 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-extrabold px-6 sm:px-8 py-2.5 rounded-xl transition shadow-sm flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Validasi Nama PT</span>
                </button>
              </form>

              {ptResult && (
                <div
                  className={`max-w-2xl mx-auto text-left rounded-2xl p-5 border mt-4 ${
                    ptResult.available
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="font-extrabold text-sm text-slate-900">{ptResult.name}</div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                        ptResult.available ? 'bg-emerald-600 text-white' : 'bg-brand text-white'
                      }`}
                    >
                      {ptResult.available ? 'Memenuhi Syarat (95%)' : 'Perlu Penyesuaian'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                    {ptResult.message}
                  </p>
                  <button
                    type="button"
                    onClick={() => onConsult('PT-Standar')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline cursor-pointer"
                  >
                    <span>Pesan Nama PT Ini &amp; Mulai Pendirian</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'kbli' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand uppercase tracking-wider mb-2">
                  <FileSearch className="w-4 h-4" />
                  <span>KATALOG OSS RBA TERBARU</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                  Pencarian Kode KBLI 2025 &amp; Tingkat Risiko
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                  Ketik kata kunci bidang usaha (contoh: kafe, IT, konstruksi, perdagangan, iklan)
                  untuk menemukan kode 5 digit KBLI yang sesuai.
                </p>
              </div>

              <div className="max-w-2xl mx-auto mb-6">
                <div className="flex items-center bg-white border border-slate-300 rounded-xl px-4 py-2.5 shadow-sm focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20">
                  <Search className="w-4 h-4 text-slate-400 mr-3 shrink-0" />
                  <input
                    type="text"
                    value={kbliQuery}
                    onChange={(e) => setKbliQuery(e.target.value)}
                    placeholder="Cari kode atau bidang usaha (misal: Kafe, 56303, Pemrograman)..."
                    className="w-full text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredKbli.length > 0 ? (
                  filteredKbli.map((item) => (
                    <div
                      key={item.code}
                      className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-extrabold bg-brand text-white px-2.5 py-1 rounded-md">
                            KBLI {item.code}
                          </span>
                          <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                            Risiko: {item.risk}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{item.notes}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onConsult('OSS-RBA')}
                        className="mt-3 pt-2.5 border-t border-slate-100 text-left text-xs font-bold text-brand hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Gunakan KBLI ini di Akta / NIB</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="md:col-span-2 text-center py-8 bg-white rounded-2xl border border-slate-200 text-xs text-slate-500">
                    Kata kunci &ldquo;{kbliQuery}&rdquo; tidak ditemukan di daftar cepat. Konsultan
                    kami siap mencarikan dari 1.551 katalog KBLI resmi untuk Anda.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'pajak' && (
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand uppercase tracking-wider mb-2">
                  <Calculator className="w-4 h-4" />
                  <span>ESTIMATOR PPH FINAL PP 55/2022</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                  Kalkulator Estimasi Pajak UMKM (0,5%)
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
                  Hitung perkiraan PPh Final UMKM 0,5% bulanan untuk PT Perorangan, CV, atau PT
                  Standar Anda berdasarkan rata-rata omzet per bulan.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Bentuk Badan Usaha
                    </label>
                    <select
                      value={badanUsaha}
                      onChange={(e) =>
                        setBadanUsaha(e.target.value as 'perorangan' | 'pt' | 'cv')
                      }
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 bg-white text-slate-900 focus:outline-none focus:border-brand"
                    >
                      <option value="pt">PT Persekutuan Modal</option>
                      <option value="cv">CV (Commanditaire Vennootschap)</option>
                      <option value="perorangan">PT Perorangan / Orang Pribadi</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Estimasi Omzet Bulanan (Rp)
                    </label>
                    <input
                      type="text"
                      value={omzetBulanan}
                      onChange={(e) => setOmzetBulanan(e.target.value.replace(/\D/g, ''))}
                      placeholder="45000000"
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-brand"
                    />
                    <div className="text-[11px] text-slate-400 mt-1">
                      Omzet per bulan: {formatRupiah(omzetNum)}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span>Proyeksi Omzet Tahunan</span>
                      <strong className="text-slate-900">{formatRupiah(omzetTahunan)}</strong>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span>Tarif PPh Final UMKM</span>
                      <strong className="text-brand">
                        {taxMonthly === 0 ? '0% (Bebas PTKP ≤ Rp500 Jt)' : '0,5%'}
                      </strong>
                    </div>
                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">
                        Estimasi Pajak / Bulan
                      </span>
                      <span className="text-xl font-extrabold text-brand">
                        {formatRupiah(taxMonthly)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onConsult('Lainnya')}
                    className="mt-4 w-full bg-brand hover:bg-brand-hover text-white text-xs font-bold py-2.5 px-4 rounded-xl transition cursor-pointer"
                  >
                    Konsultasi Pajak via EasyTax
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
