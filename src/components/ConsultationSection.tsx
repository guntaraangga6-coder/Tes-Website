import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Lock, MessageCircle, Send } from 'lucide-react';
import { BRAND_IMAGES } from '../data/easylegalData';
import { ImageWithFallback } from './ImageWithFallback';

interface ConsultationSectionProps {
  preselectedService?: string;
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  preselectedService,
}) => {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [layanan, setLayanan] = useState(preselectedService || 'PT');
  const [pesan, setPesan] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setLayanan(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !email.trim() || !whatsapp.trim()) return;
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `https://wa.me/62817770048?text=${encodeURIComponent(
    `Halo EasyLegal, saya ${nama} (${whatsapp}). Saya tertarik dengan layanan ${layanan}. ${
      pesan ? `Catatan: ${pesan}` : ''
    }`
  )}`;

  return (
    <section
      className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80"
      id="konsultasi"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Left: Personal Legal Assistant & Trust Info */}
            <div className="lg:col-span-5 bg-slate-50/70 p-8 sm:p-12 text-slate-800 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200/80">
              <div className="relative z-10 space-y-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug text-slate-900">
                  Bingung Menentukan Bentuk Badan Usaha atau KBLI?
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Konsultan legal spesialis kami siap membedah kebutuhan bisnis Anda, memberikan
                  rekomendasi perizinan yang tepat, dan menghitung estimasi biaya secara transparan.
                </p>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-soft flex items-center gap-3.5">
                  <ImageWithFallback
                    src={BRAND_IMAGES.customerSuccess}
                    alt="Customer Success EasyLegal"
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand shrink-0"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      Personal Legal Assistant
                    </div>
                    <div className="text-xs text-slate-500">Tim hukum kami siap bantu Anda</div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Online Menjawab Pertanyaan</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-8 mt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-brand" />
                  <span>Data Privasi Dijamin Aman</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  <span>Respon &lt; 5 Menit</span>
                </span>
              </div>
            </div>

            {/* Right: Interactive Consultation Form */}
            <div className="lg:col-span-7 p-8 sm:p-12 bg-white">
              <div className="mb-6">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Dapatkan Promo &amp; Penawaran Menarik
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1">
                  Isi formulir singkat di bawah ini. Tim legal kami akan segera menghubungi Anda
                  melalui WhatsApp.
                </p>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900">
                        Permintaan Konsultasi Terkirim!
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        Terima kasih <strong>{nama}</strong>! Konsultan hukum EasyLegal akan
                        menghubungi nomor WhatsApp <strong>{whatsapp}</strong> dengan informasi
                        penawaran <strong>{layanan}</strong>.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Lanjutkan Langsung ke WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-slate-600 hover:text-brand px-4 py-2.5 rounded-xl border border-slate-200 bg-white transition cursor-pointer"
                    >
                      Kirim Permintaan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-bold text-slate-700 mb-1"
                        htmlFor="nama_lengkap"
                      >
                        Nama Lengkap*
                      </label>
                      <input
                        id="nama_lengkap"
                        name="nama"
                        type="text"
                        required
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        placeholder="Contoh: Hendra Pratama"
                        className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-bold text-slate-700 mb-1"
                        htmlFor="email_user"
                      >
                        Alamat Email*
                      </label>
                      <input
                        id="email_user"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@perusahaan.com"
                        className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-xs font-bold text-slate-700 mb-1"
                        htmlFor="no_wa"
                      >
                        No. WhatsApp Aktif*
                      </label>
                      <input
                        id="no_wa"
                        name="whatsapp"
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="0812-xxxx-xxxx"
                        className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-bold text-slate-700 mb-1"
                        htmlFor="layanan_diminati"
                      >
                        Layanan yang Dibutuhkan*
                      </label>
                      <select
                        id="layanan_diminati"
                        name="layanan"
                        value={layanan}
                        onChange={(e) => setLayanan(e.target.value)}
                        className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
                      >
                        <option value="PT">Pendirian PT Lengkap (Paket Hemat)</option>
                        <option value="PT-Standar">Pendirian PT Standar (Paket Complete)</option>
                        <option value="PT-Perorangan">Pendirian PT Perorangan</option>
                        <option value="CV">Pendirian CV</option>
                        <option value="PT-PMA">Pendirian PT PMA (Foreign Investment)</option>
                        <option value="Merek-HKI">Pendaftaran Merek DJKI</option>
                        <option value="OSS-RBA">Perizinan Usaha &amp; NIB OSS RBA</option>
                        <option value="ISO-PSE">Sertifikasi ISO &amp; PSE Kominfo</option>
                        <option value="PT-VO">Sewa Virtual Office &amp; Bundling</option>
                        <option value="Lainnya">Lainnya / Konsultasi Dulu</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-xs font-bold text-slate-700 mb-1"
                      htmlFor="pesan_pertanyaan"
                    >
                      Pesan atau Kebutuhan Spesifik
                    </label>
                    <textarea
                      id="pesan_pertanyaan"
                      name="pesan"
                      rows={3}
                      value={pesan}
                      onChange={(e) => setPesan(e.target.value)}
                      placeholder="Tuliskan pertanyaan seputar perizinan, lokasi domisili, atau kendala usaha Anda..."
                      className="w-full text-xs sm:text-sm rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-brand hover:bg-brand-hover text-white font-bold text-sm py-3 px-6 rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Kirim &amp; Dapatkan Konsultasi Gratis</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[11px] text-center text-slate-400 mt-2">
                    Data Anda 100% terjaga kerahasiaannya dan tidak akan disebarluaskan.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
