/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Landmark, Compass, Award, Target, Quote } from "lucide-react";
import { motion } from "motion/react";
import { IMAGES } from "../constants/images";

export default function AboutUs() {
  // Vision & Mission animation delay helper
  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="w-full bg-zinc-950 text-white min-h-screen">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-zinc-950 border-b border-zinc-900 py-16 md:py-24 px-4 text-center">
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
            MENGENAL LEBIH DEKAT
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase font-sans">
            TENTANG KAMI
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Sejarah panjang ketekunan konstruksi sipil, merancang ruang berkualitas tinggi, dan melahirkan karya-karya presisi berlisensi resmi di Tangerang Selatan.
          </p>
        </div>
      </section>

      {/* 1. Founder Spotlight (Hanya 1 Orang Sesuai Panduan) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Big Artistic Photo (Left column - takes 5 cols on large screen) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group rounded-2xl overflow-hidden aspect-[4/5] bg-zinc-800 border border-zinc-800"
            >
              <img
                src={IMAGES.founder}
                alt="Ir. Hendra Wijaya - Founder & CEO"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
              />
              {/* Artistic border offset */}
              <div className="absolute inset-0 border-2 border-orange-500 rounded-2xl m-3 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity" />

              {/* Tag overlay */}
              <div className="absolute bottom-5 left-5 z-25 bg-zinc-950/90 border border-zinc-800 px-4 py-2 rounded shadow-lg backdrop-blur-2xs">
                <span className="block text-orange-500 text-[9px] font-mono font-bold tracking-widest uppercase">CEO & FOUNDER</span>
                <span className="block text-white text-xs font-black uppercase">Ir. Hendra Wijaya</span>
              </div>
            </motion.div>
          </div>

          {/* Leader Info & Quotes (Right column - takes 7 cols on large screen) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
              FOUNDER MESSAGE
            </span>
            <h2 className="text-2xl md:text-3.5xl font-black text-white uppercase leading-tight font-sans">
              "KOMITMEN SIPIL PADA SETIAP SENTIMETER COR-CORAN."
            </h2>

            {/* Quote container */}
            <div className="relative bg-zinc-900 border-l-4 border-orange-600 p-6 rounded-r-xl rounded-b-xl">
              <Quote className="absolute top-4 right-4 w-12 h-12 text-zinc-830 pointer-events-none" />
              <p className="text-zinc-300 text-xs italic leading-relaxed relative z-10">
                “Membangun bukan sekadar urusan menumpuk hebel dan menuang beton cor. Bagi saya dan seluruh tim di Umais Construction, setiap hunian adalah monumen dedikasi keluarga. Kami bersyukur dipercaya mewujudkan rasa aman dan keindahan dalam satu bentuk struktur yang akan berdiri kokoh hingga generasi-generasi mendatang.”
              </p>
              <span className="block text-[10px] font-mono text-zinc-500 mt-4 font-bold uppercase">— IR. HENDRA WIJAYA, S.T., M.T. (IPM.)</span>
            </div>

            <div className="text-zinc-400 text-3xs md:text-xs leading-relaxed space-y-4">
              <p>
                Lulusan Teknik Sipil dengan pengalaman lebih dari satu dekade di industri jasa konstruksi di Indonesia, Ir. Hendra menginisiasi berdirinya Umais Construction sebagai kontraktor berskala kecil-menengah berbiaya transparan bebas kekhawatiran.
              </p>
              <p>
                Di bawah kepemimpinan beliau, tim kami menjamin seluruh konstruksi dipastikan presisi, menggunakan metode pengawasan berprosedur mutu baku sipil sipit, dan bebas dari manipulasi material ataupun pembengkakan RAB yang merugikan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision & Mission Section with scrolling animations */}
      <section className="bg-zinc-900 py-16 md:py-24 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left: Visi */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-600/10 rounded-xl text-orange-500 border border-orange-600/20">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-white uppercase font-sans">VISI PERUSAHAAN</h3>
              </div>
              <p className="text-zinc-300 text-xs leading-relaxed">
                Menjadi perusahaan kontraktor pelaksana konstruksi sipil dan perumahan premium swasta tepercaya nomor satu di Tangerang Selatan yang memadukan kekuatan struktur militeristik dengan nilai estetika arsitektur yang berkelanjutan.
              </p>
            </div>

            {/* Right: Misi with staggered bullet inputs */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-600/10 rounded-xl text-orange-500 border border-orange-600/20">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-white uppercase font-sans">MISI KAMI</h3>
              </div>

              <motion.ul
                variants={listVariants}
                initial="hidden"
                whileInView="show"
                className="space-y-4"
              >
                {[
                  "Menyediakan solusi perhitungan RAB pembangunan paling transparan dan mengikat agar terhindar dari pembengkakan biaya tak perlu.",
                  "Mengaplikasikan teknik rekayasa sipil standar SNI tinggi dengan tenaga spesialis bersertifikat kerja konstruksi resmi.",
                  "Menghadirkan pelayanan paska-serah terima bergaransi yang tulus bagi kepuasan dan ketenangan pikiran setiap pelanggan.",
                  "Membentuk lingkungan kerja konstruksi yang mengedukasi kerja aman, ramah lingkungan, serta presisi siku yang terukur ketat."
                ].map((missionText, mIdx) => (
                  <motion.li
                    variants={itemVariants}
                    key={mIdx}
                    className="flex gap-3 text-xs text-zinc-350 leading-relaxed"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-600/10 text-orange-500 font-mono text-[10px] font-black border border-orange-600/20">
                      {mIdx + 1}
                    </span>
                    <span>{missionText}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Team Photo Supplement */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden aspect-video max-h-[500px] bg-zinc-800 border border-zinc-800">
          <img
            src={IMAGES.team}
            alt="Umais Construction Civil Field Team"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover contrast-105"
          />
          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent" />

          {/* Floating box on top */}
          <div className="absolute bottom-6 left-6 right-6 md:left-10 md:bottom-10 md:right-auto md:max-w-md bg-zinc-950/90 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-orange-500 font-mono font-bold leading-none uppercase">
              <Award className="w-4 h-4" />
              <span>TIM PENGAWAS & PERENCANA BERPENGALAMAN</span>
            </div>
            <span className="block text-white text-base font-black uppercase leading-tight">KOMPETEN Lapangan</span>
            <p className="text-zinc-400 text-3xs leading-relaxed">
              Seluruh pekerja lapangan dipimpin oleh mandor berpengalaman belasan tahun, diawasi harian oleh kepala pengawas bersertifikat keahlian resmi, menjamin tidak ada kesalahan jarak pembesian cor ataupun kelonggaran siku dinding batu bata.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
