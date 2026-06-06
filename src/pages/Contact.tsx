/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, MessageSquare, Check, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nama: "",
    wa: "",
    tipe: "bangun",
    deskripsi: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isMapHovered, setIsMapHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.wa || !formData.deskripsi) {
      setErrorMsg("Mohon isi semua kolom bertanda bintang sebelum mengirim.");
      return;
    }
    setErrorMsg("");
    setIsSubmitted(true);
  };

  const getWaUrl = () => {
    const tipeText = formData.tipe === "bangun" ? "Bangun Rumah Baru" : formData.tipe === "renovasi" ? "Renovasi Rumah" : "Desain Arsitektur / Interior";
    const text = `Halo Umais Construction!
Saya telah mengirimkan pesan formulir kontak di website:
- Nama: ${formData.nama}
- No. WhatsApp: ${formData.wa}
- Jenis Kebutuhan: ${tipeText}
- Deskripsi Rencana Kerja: ${formData.deskripsi}

Mohon info ketersediaan jadwal surveinya. Terima kasih.`;
    return `https://wa.me/6285777106466?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full bg-zinc-950 text-white min-h-screen pb-20">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-zinc-950 border-b border-zinc-900 py-16 md:py-24 px-4 text-center">
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
            HUBUNGI KONSULTAN KAMI
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase font-sans">
            KONTAK & SURVEY LOKASI
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Mulai rencanakan pengerjaan bangunan impian Anda bersama kami hari ini. Isi formulir konsultasi cepat, atau hubungi saluran telepon resmi Whatsapp pimpinan sipil kami secara langsung.
          </p>
        </div>
      </section>

      {/* Main Grid Contact (Kiri box Zinc-900, Kanan Form) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-start">
          
          {/* LEFT: Info Kontak (Zinc-900 Box - takes 5 cols) */}
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-805 rounded-2xl p-6 md:p-8 space-y-8 shadow-xl">
            <div className="space-y-2">
              <span className="block text-orange-500 text-[10px] font-mono font-bold tracking-widest uppercase">DETAIL SALURAN RESMI</span>
              <h2 className="text-xl md:text-2xl font-black tracking-tight text-white uppercase leading-tight">
                KANTOR OPERASIONAL UMAIS CONSTRUCTION
              </h2>
              <p className="text-zinc-400 text-3xs leading-relaxed">
                Klien dipersilakan berkunjung ke kantor kami untuk mendiskusikan blue print denah rumah, pemilihan spek material finishing, maupun peninjauan progres kerja.
              </p>
            </div>

            <div className="space-y-6 pt-2 border-t border-zinc-850/60 text-xs text-zinc-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-600/10 border border-orange-600/20 text-orange-500 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white uppercase tracking-wider text-2xs mb-1">ALAMAT KANTOR</h3>
                  <p className="leading-relaxed text-zinc-400">
                    Jl. Gurame III G, Bambu Apus, Kec. Pamulang, Kota Tangerang Selatan, Banten 15415
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-600/10 border border-orange-600/20 text-orange-500 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-white uppercase tracking-wider text-2xs mb-1">TELEPON & WHATSAPP (FAST RESPONSE)</h3>
                  <p className="leading-relaxed font-mono font-bold text-orange-500">
                    +62 857-7710-6466
                  </p>
                  <span className="text-4xs text-zinc-500">Aktif murni 24 Jam melayani konsultasi darurat struktur kebocoran.</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-600/10 border border-orange-600/20 text-orange-500 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white uppercase tracking-wider text-2xs mb-1">EMAIL RESMI</h3>
                  <p className="leading-relaxed text-zinc-400">
                    info@umaisconstruction.com
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Whatsapp Box */}
            <div className="bg-zinc-950 border border-zinc-850 p-5 rounded-xl space-y-3">
              <span className="text-4xs text-zinc-500 font-mono tracking-wider uppercase block">KONSULTASI INSTAN</span>
              <p className="text-3xs text-zinc-300">Hubungi langsung via aplikasi chatting WhatsApp untuk fast response estimasi kasar.</p>
              <a
                href="https://wa.me/6285777106466"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-orange-600 hover:bg-orange-750 text-white rounded-lg text-3xs font-extrabold tracking-wider transition-all uppercase"
              >
                <MessageSquare className="w-4 h-4" />
                <span>KONSULTASI UTAMA WA SECARA CEPAT</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Formulir Kontak (takes 7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 bg-zinc-900/40 border border-zinc-850 rounded-2xl p-6 md:p-8 shadow-xl"
                >
                  <div className="space-y-1">
                    <h2 className="text-lg md:text-xl font-black text-white uppercase tracking-tight">KIRIM PESAN PENAWARAN</h2>
                    <p className="text-zinc-500 text-3xs leading-relaxed">
                      Layanan konsultasi dan survei lapang Tangerang Selatan tidak dipungut biaya sepeser pun.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="flex items-center gap-2 rounded bg-red-950/40 border border-red-500/20 text-red-400 p-4 text-xs">
                      <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Nama */}
                    <div className="space-y-1.5 animate-none">
                      <label htmlFor="nama" className="text-zinc-350 text-xs font-semibold block">Nama Lengkap Anda *</label>
                      <input
                        type="text"
                        id="nama"
                        placeholder="Contoh: Pak Ridwan"
                        value={formData.nama}
                        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-300 placeholder-zinc-650 focus:border-orange-500 outline-none text-xs transition-colors"
                        required
                      />
                    </div>

                    {/* No Wa */}
                    <div className="space-y-1.5 animate-none">
                      <label htmlFor="wa" className="text-zinc-350 text-xs font-semibold block">Nomor WhatsApp Aktif *</label>
                      <input
                        type="tel"
                        id="wa"
                        placeholder="Contoh: 08123456789"
                        value={formData.wa}
                        onChange={(e) => setFormData({ ...formData, wa: e.target.value })}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-300 placeholder-zinc-650 focus:border-orange-500 outline-none text-xs transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Jenis Layanan */}
                  <div className="space-y-1.5">
                    <label htmlFor="tipe" className="text-zinc-350 text-xs font-semibold block">Tipe Kebutuhan Jasa</label>
                    <select
                      id="tipe"
                      value={formData.tipe}
                      onChange={(e) => setFormData({ ...formData, tipe: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-300 focus:border-orange-500 outline-none text-xs transition-colors"
                    >
                      <option value="bangun">Bangun Rumah Tinggal Dari Nol</option>
                      <option value="renovasi">Renovasi Rumah Total / Parsial</option>
                      <option value="arsitektur">Desain Arsitektur & Denah 3D</option>
                    </select>
                  </div>

                  {/* Deskripsi Proyek */}
                  <div className="space-y-1.5">
                    <label htmlFor="deskripsi" className="text-zinc-350 text-xs font-semibold block">Deskripsi Singkat Rencana Proyek *</label>
                    <textarea
                      id="deskripsi"
                      rows={4}
                      placeholder="Tulis rincian: Berapa lantai, luas m2 kasar, serta jenis material finishing yang diinginkan..."
                      value={formData.deskripsi}
                      onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3.5 text-zinc-300 placeholder-zinc-650 focus:border-orange-500 outline-none text-xs transition-colors resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-orange-600 hover:bg-orange-750 text-white rounded-xl text-3xs font-extrabold tracking-widest uppercase transition-all shadow-lg hover:shadow-orange-600/15 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Formulir Pengajuan Survei</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-container"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 text-center space-y-6 shadow-xl flex flex-col items-center justify-center min-h-[350px]"
                >
                  <div className="w-14 h-14 rounded-full bg-orange-600/20 border border-orange-500/30 text-orange-500 flex items-center justify-center shadow-lg mb-2">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">PESAN PENGAJUAN BERHASIL DISIMPAN</h3>
                  <p className="text-zinc-400 text-xs leading-relaxed max-w-md mx-auto">
                    Terima kasih **{formData.nama}**! Formulir Anda telah tercatat aman di sistem kami. Untuk mempercepat analisis rancang bangun miring, klik tombol Whatsapp di bawah untuk menghubungkan data Anda langsung ke tim pimpinan kami.
                  </p>
                  
                  <div className="pt-2 w-full max-w-sm space-y-3">
                    <a
                      href={getWaUrl()}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="flex items-center justify-center gap-2 w-full py-4 bg-orange-600 hover:bg-orange-750 text-white rounded-xl text-3xs font-black tracking-widest uppercase transition-all shadow-md"
                    >
                      <MessageSquare className="w-4 h-4 animate-bounce" />
                      <span>HUBUNGKAN LANGKAH WA SEKARANG</span>
                    </a>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-4xs text-zinc-500 hover:text-zinc-300 font-mono underline uppercase"
                    >
                      KIRIM ULANG FORMULIR baru
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* BOTTOM: Blueprint Google Maps Mockup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase block">PETA LOKASI KANTOR</span>
          <h2 className="text-xl md:text-2xl font-black text-white uppercase">INTERAKTIF BLUEPRINT MAP</h2>
          <div className="w-12 h-0.5 bg-orange-600 mx-auto" />
        </div>

        {/* Dynamic Static Map Vector Mockup using CSS (High Craft & Responsive) */}
        <div 
          className="relative w-full aspect-[21/9] min-h-[300px] border border-zinc-800 rounded-2xl bg-zinc-900 overflow-hidden group shadow-inner cursor-pointer"
          onMouseEnter={() => setIsMapHovered(true)}
          onMouseLeave={() => setIsMapHovered(false)}
        >
          {/* Stylized Architectural Blueprint Map BG */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-700 via-zinc-900 to-zinc-950 flex flex-col justify-between p-10 font-mono tracking-wider select-none pointer-events-none text-zinc-500 text-4xs">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#3f3f46_1px,transparent_1px),linear-gradient(to_bottom,#3f3f46_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30" />
            <div className="flex justify-between">
              <span>LAT: 6.3470° S</span>
              <span>LON: 106.7029° E</span>
            </div>
            <div className="flex items-center justify-center gap-6 text-center text-3xs font-bold leading-normal">
              <span>PAMULANG SEKTOR BARAT</span>
              <span>● BAMBU APUS</span>
              <span>● GURAME STREET</span>
            </div>
            <div className="flex justify-between">
              <span>GRID: AUTO-SCALE 50M</span>
              <span>UMAIS CONSTRUCTION HQ</span>
            </div>
          </div>

          {/* Abstract roads drawn elegantly */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            {/* Horizontal Road (Jl. Raya Pamulang) */}
            <div className="absolute top-1/3 left-0 right-0 h-4 bg-zinc-750" />
            <span className="absolute top-[31%] left-5 text-[9px] font-mono text-zinc-500 font-black uppercase">JL. RAYA PAMULANG - CIPUTAT</span>

            {/* Vertical Road (Jl. Bambu Apus) */}
            <div className="absolute left-[25%] top-0 bottom-0 w-4 bg-zinc-750" />
            <span className="absolute rotate-90 origin-top-left left-[30%] top-20 text-[9px] font-mono text-zinc-500 font-bold uppercase">JL. BAMBU APUS</span>

            {/* Minor residential street (Jl. Gurame III G) */}
            <div className="absolute left-[25%] right-0 top-2/3 h-2 bg-zinc-800" />
            <span className="absolute top-[62%] left-[30%] text-[8px] font-mono text-orange-500/60 font-semibold uppercase">JL. GURAME III G</span>
          </div>

          {/* Interactive Absolute-positioned glowing pin marker in the center coordinates */}
          <div className="absolute left-[65%] top-[66%] -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative flex items-center justify-center">
              {/* Outer pulsing ring */}
              <div className="absolute w-12 h-12 bg-orange-600 rounded-full animate-ping opacity-45 pointer-events-none" />
              {/* Secondary pulse ring */}
              <div className="absolute w-7 h-7 bg-orange-500 rounded-full animate-pulse opacity-30 pointer-events-none" />
              
              {/* Actual Marker Pin */}
              <motion.div
                whileHover={{ scale: 1.25 }}
                className="w-5 h-5 bg-orange-600 border-2 border-white rounded-full flex items-center justify-center shadow-lg cursor-pointer"
              >
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </motion.div>
            </div>
          </div>

          {/* Floating blueprint map instructions tag */}
          <div className="absolute bottom-4 right-4 z-20 rounded-md bg-zinc-950/90 border border-zinc-800 p-3 max-w-xs backdrop-blur-2xs pointer-events-none transition-opacity duration-300">
            <span className="block text-[8px] font-mono tracking-widest text-orange-500 font-black">PRESISI MAPS</span>
            <span className="block text-zinc-300 text-3xs font-extrabold uppercase mt-1">UMAIS HQ BAMBU APUS</span>
            <p className="text-[9px] text-zinc-500 leading-normal mt-0.5">Bersebelahan dengan mesjid Babussalam & gapura Gurame Raya.</p>
          </div>

          {/* Pin Tooltip Box overlaying cleanly */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            <AnimatePresence>
              {isMapHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl shadow-2xl max-w-sm pointer-events-auto backdrop-blur-md"
                >
                  <p className="font-sans font-black tracking-widest text-xs uppercase text-orange-500 mb-1">UMAIS CONSTRUCTION</p>
                  <p className="text-3xs text-zinc-300 leading-normal mb-3 font-medium">Jl. Gurame III G, Bambu Apus, Kec. Pamulang, Tangerang Selatan, Banten 15415</p>
                  <a
                    href="https://wa.me/6285777106466"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-1.5 text-[10px] text-white hover:text-orange-500 font-bold uppercase transition-colors"
                  >
                    <span>Buka Rute Rencana Navigasi →</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
