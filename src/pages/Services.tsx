/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, HardHat, Paintbrush, ShieldCheck, CheckCircle2, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import { SERVICES_DATA } from "../data/staticData";

export default function Services() {
  const iconMap: Record<string, any> = {
    Home: Home,
    HardHat: HardHat,
    Paintbrush: Paintbrush,
    ShieldCheck: ShieldCheck
  };

  return (
    <div className="w-full bg-zinc-950 text-white min-h-screen">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-zinc-950 border-b border-zinc-900 py-16 md:py-24 px-4 text-center">
        {/* Soft radial highlights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-orange-650/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
            LAYANAN PROFESIONAL KAMI
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase font-sans">
            APA YANG KAMI LAYANi
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Menyediakan keahlian sipil berlisensi dengan komitmen tinggi sejak fase konsultasi bentuk lahan awal, perhitungan RAB konkret, hingga pengerjaan detail interior halus.
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {SERVICES_DATA.map((srv, index) => {
            const IconComponent = iconMap[srv.iconName] || HardHat;

            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                // Custom large shadow hover and transitions as requested
                className="bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden shadow-md hover:shadow-[0_20px_50px_rgba(234,88,12,0.15)] hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image layout container - with explicit aspect-ratio and bg-zinc-800 placeholder as requested */}
                <div className="aspect-[16/10] bg-zinc-800 relative w-full overflow-hidden">
                  <img
                    src={srv.imageUrl}
                    alt={srv.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                  {/* Overlay shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-80" />

                  {/* Icon floating */}
                  <div className="absolute bottom-4 left-4 z-15 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center shadow-lg">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-black tracking-wider text-white uppercase bg-zinc-950/80 px-2.5 py-1 rounded backdrop-blur-2xs">
                      {srv.iconName === "Home" ? "SIPIL" : srv.iconName === "HardHat" ? "RENOVASI" : srv.iconName === "Paintbrush" ? "ESTETIKA" : "KONTROL"}
                    </span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h2 className="text-lg md:text-xl font-black text-white uppercase tracking-tight">
                      {srv.title}
                    </h2>
                    <p className="text-zinc-400 text-3xs md:text-xs leading-relaxed">
                      {srv.description}
                    </p>

                    {/* Features list (Bullet points) with check markers */}
                    <div className="space-y-2.5 pt-2 border-t border-zinc-850/60">
                      {srv.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span className="text-4xs md:text-3xs text-zinc-350 leading-relaxed">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-850/60">
                    <a
                      href={`https://wa.me/6285777106466?text=${encodeURIComponent(
                        `Halo Umais Construction, saya tertarik berkonsultasi mengenai layanan "${srv.title}". Mohon info rincian harganya.`
                      )}`}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-950 text-orange-500 border border-orange-600/25 hover:bg-orange-650 hover:text-white hover:border-orange-650 rounded-xl text-3xs font-extrabold tracking-widest uppercase transition-all"
                    >
                      <MessageSquare className="w-4.5 h-4.5" />
                      <span>Ajukan Pertanyaan Jasa & Survey →</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Trust & Guarantee Section */}
      <section className="bg-zinc-900 py-16 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase block">
            JAMINAN MUTU UMAIS
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase">
            MENGAPA MEMILIH UTAMA KAMI?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 text-center text-zinc-300">
            <div className="space-y-2">
              <span className="text-3xl font-black text-orange-500 font-mono block">100%</span>
              <h3 className="text-xs font-bold uppercase text-white">Transparan</h3>
              <p className="text-3xs text-zinc-500 leading-relaxed max-w-2xs mx-auto">
                Setiap rupiah bahan bangunan tercatat detail di RAB terkomputerisasi.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-3xl font-black text-orange-500 font-mono block">SNI</span>
              <h3 className="text-xs font-bold uppercase text-white">Bahan Baku Bermutu</h3>
              <p className="text-3xs text-zinc-500 leading-relaxed max-w-2xs mx-auto">
                Baja ringan SNI, semen pilihan terbaik, dan besi ulir bersertifikasi pabrik resmi.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-3xl font-black text-orange-500 font-mono block">1 TAHUN</span>
              <h3 className="text-xs font-bold uppercase text-white">Garansi Struktur</h3>
              <p className="text-3xs text-zinc-500 leading-relaxed max-w-2xs mx-auto">
                Jaminan perbaikan kebocoran atap & retak dinding bebas khawatir.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
