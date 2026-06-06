/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowRight, Star, MessageSquare, Landmark, Clock, HardHat, ShieldCheck, ChevronRight, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES } from "../constants/images";
import { PROJECTS_DATA, SERVICES_DATA, TESTIMONIALS_DATA, FAQS_DATA, ARTICLES_DATA } from "../data/staticData";
import { Article } from "../types";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import CostCalculator from "../components/CostCalculator";

interface HomeProps {
  setActiveTab: (tab: string) => void;
  setSelectedArticle: (article: Article) => void;
  onNavigateToContact: () => void;
}

export default function Home({ setActiveTab, setSelectedArticle, onNavigateToContact }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play the Hero Image Slideshow using FADE transitions instead of sliding
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const heroSlides = [
    {
      img: IMAGES.hero1,
      tagline: "KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI."
    },
    {
      img: IMAGES.hero2,
      tagline: "KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI."
    }
  ];

  return (
    <div className="w-full bg-zinc-950 text-white overflow-hidden">
      {/* 1. Hero Section (Smooth Autoplay FADE Slider) */}
      <section className="relative h-[85vh] min-h-[500px] w-full flex items-center justify-center bg-zinc-950 overflow-hidden">
        {/* Underlay Image Slider */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full aspect-video bg-zinc-900"
            >
              <img
                src={heroSlides[currentSlide].img}
                alt="Konstruksi Premium"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-all duration-1000"
              />
            </motion.div>
          </AnimatePresence>

          {/* Heavy Dark Overlay for Contrast (approx bg-zinc-950/70) */}
          <div className="absolute inset-0 bg-zinc-950/75 z-10" />
        </div>

        {/* Foreground Centered Text Layout (Rapi & Center) */}
        <div className="relative z-20 max-w-4xl mx-auto px-4 text-center flex flex-col items-center justify-center h-full">
          {/* Badge Atas: Pill Blur */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-4 py-1.5 mb-6 shadow-sm"
          >
            <span className="text-[10px] md:text-2xs font-extrabold tracking-[0.2em] text-orange-500 uppercase">
              {heroSlides[currentSlide].tagline}
            </span>
          </motion.div>

          {/* Judul Utama (Ukuran sedang: text-xl md:text-3xl lg:text-4xl) */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-3xl lg:text-4xl font-black tracking-tight leading-tight uppercase font-sans mb-4 max-w-3xl"
          >
            “Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna.”
          </motion.h1>

          {/* Sub deskripsi (Kecil & Lembut - text-italic abu-abu tipis) */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-zinc-400 text-xs md:text-sm font-medium italic mt-2 mb-10 max-w-2xl leading-relaxed"
          >
            “Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.”
          </motion.p>

          {/* CTA Button: Capsule Oval with thin white border, no solid fill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <button
              onClick={onNavigateToContact}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-transparent text-white focus:outline-none hover:border-orange-500 hover:text-orange-400 px-8 py-4 text-xs font-black tracking-widest uppercase transition-all duration-500 group cursor-pointer"
            >
              <span>Mulai Konsultasi Proyek</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* Carousel indicators */}
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-10 h-1 rounded-full transition-all duration-300 ${
                currentSlide === idx ? "bg-orange-500" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Service Highlight (Grid 4 Kolom) */}
      <section className="py-16 md:py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
              LAYANAN UTAMA
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase mt-2">
              SOLUSI KONSTRUKSI TERGANCANG
            </h2>
            <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES_DATA.map((srv, index) => {
              // Map icon string to representative icon element
              const icons = [Landmark, HardHat, Clock, ShieldCheck];
              const Icon = icons[index % icons.length];

              return (
                <motion.div
                  key={srv.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-zinc-900 border border-zinc-850 p-6 rounded-2xl flex flex-col justify-between hover:border-orange-600/50 transition-all duration-300 group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-orange-600/10 border border-orange-600/20 text-orange-500 flex items-center justify-center mb-5 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="text-base font-black tracking-wide text-white uppercase mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-zinc-400 text-3xs leading-relaxed line-clamp-3 mb-6">
                      {srv.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab("services")}
                    className="inline-flex items-center gap-1.5 text-orange-500 text-3xs font-extrabold tracking-wider group-hover:text-orange-400 uppercase transition-colors"
                  >
                    <span>Pelajari Lebih Lanjut</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Project Shortcut (Lihat Semua Proyek + Sebelum-Sesudah Slider) */}
      <section className="py-16 md:py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Info Text (35% columns width) */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase block">
                PORTOFOLIO PILIHAN
              </span>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase leading-tight">
                BUKTI NYATA KUALITAS LAYANAN KAMI
              </h2>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Teknologi restorasi bangunan dan keterampilan para tukang sipil ahli Umais Construction diuji pada proyek renovasi hunian eksklusif berikut. Lihat perbandingan langsung kondisi sebelum pembongkaran dan hasil akhir yang megah.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setActiveTab("projects")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-750 px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-all shadow-md cursor-pointer"
                >
                  <span>Lihat Semua Proyek</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab("services")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 hover:border-white px-6 py-3.5 text-xs font-bold tracking-wider text-zinc-300 hover:text-white uppercase transition-all"
                >
                  <span>Pelajari Layanan</span>
                </button>
              </div>
            </div>

            {/* Visual: Before-After Drag-Slider Container (65% columns width) */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-3"
              >
                <BeforeAfterSlider
                  beforeUrl={IMAGES.homeBefore}
                  afterUrl={IMAGES.homeAfter}
                />
                <div className="flex justify-between items-center text-4xs font-mono text-zinc-500 px-1">
                  <span>← Geser slider untuk melihat komparasi →</span>
                  <span>Pamulang, Tangerang Selatan</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Cost Calculator RAB Kasar */}
      <section className="py-16 md:py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
              TRANSPARANSI ANGGARAN
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase mt-2">
              HITUNG KEBUTUHAN BIAYA PEMBANGUNAN
            </h2>
            <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
          </div>

          <CostCalculator />
        </div>
      </section>

      {/* 5. Home Testimonials (Sampai 3 vertikal di mobile) */}
      <section className="py-16 md:py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
              REPUTASI KAMI
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase mt-2">
              KATA MEREKA YANG TELAH MEMBUKTIKAN
            </h2>
            <p className="text-zinc-500 text-xs mt-2 italic">Dapatkan testimoni nyata dari klien perumahan premium kami.</p>
          </div>

          {/* Testimonials layout: Vertikal di mobile, Horizontal di Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-zinc-950 border border-zinc-850 p-6 rounded-2xl flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex gap-1.5 text-orange-500 mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange-500" />
                    ))}
                  </div>
                  <p className="text-zinc-300 text-xs leading-relaxed italic mb-6">
                    “{item.text}”
                  </p>
                </div>
                <div className="border-t border-zinc-900 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="text-zinc-200 text-xs font-bold uppercase">{item.name}</h4>
                    <p className="text-zinc-500 text-4xs font-mono mt-0.5">{item.role}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-600 text-xs font-mono">
                    ″
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Home FAQ System Minimalis */}
      <section className="py-16 md:py-24 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
              PERTANYAAN UMUM
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase mt-2">
              YANG SERING DITANYAKAN KLIEN
            </h2>
            <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-4">
            {FAQS_DATA.slice(0, 4).map((faq) => {
              const [isExpanded, setIsExpanded] = useState(false);
              return (
                <div
                  key={faq.id}
                  className="bg-zinc-900/60 border border-zinc-850 rounded-xl overflow-hidden transition-colors hover:border-zinc-800"
                >
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full flex items-center justify-between p-5 text-left text-xs font-bold text-zinc-200 hover:text-white uppercase transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-850 text-orange-500 text-base font-bold transition-transform duration-300">
                      {isExpanded ? "-" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="p-5 pt-0 border-t border-zinc-900 text-3xs text-zinc-400 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => setActiveTab("faq")}
              className="inline-flex items-center gap-1.5 text-xs text-orange-500 hover:text-orange-400 font-bold uppercase tracking-wider"
            >
              <span>Buka Semua FAQ Klien →</span>
            </button>
          </div>
        </div>
      </section>

      {/* 7. Home Artikel (Tentang Konstruksi, Sampai 3) */}
      <section className="py-16 md:py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
              WAKAF ILMU & TIPS
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase mt-2">
              ARTIKEL SEPUTAR KONSTRUKSI
            </h2>
            <div className="w-12 h-1 bg-orange-600 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES_DATA.map((art, index) => (
              <motion.article
                key={art.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-zinc-950 border border-zinc-850 rounded-2xl overflow-hidden group hover:border-orange-500/30 transition-all duration-300"
              >
                <div
                  className="aspect-[16/9] bg-zinc-800 w-full overflow-hidden cursor-pointer"
                  onClick={() => setSelectedArticle(art)}
                >
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-4xs text-zinc-500 font-mono">
                    <span className="text-orange-500 font-semibold">{art.category}</span>
                    <span>{art.publishedAt}</span>
                  </div>
                  <h3
                    className="text-xs md:text-sm font-black text-white hover:text-orange-500 uppercase transition-colors line-clamp-2 cursor-pointer leading-snug"
                    onClick={() => setSelectedArticle(art)}
                  >
                    {art.title}
                  </h3>
                  <p className="text-zinc-400 text-3xs leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                  <div className="pt-3 border-t border-zinc-900 flex items-center justify-between">
                    <span className="text-4xs text-zinc-500 font-mono">{art.readTime}</span>
                    <button
                      onClick={() => setSelectedArticle(art)}
                      className="inline-flex items-center gap-1 text-orange-500 text-3xs font-extrabold tracking-wider hover:text-orange-400 uppercase"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>BACALAH →</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Home CTA (Consultation Banner) */}
      <section className="relative py-20 bg-zinc-950 border-t border-zinc-900">
        {/* Subtle blur highlights */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-orange-600/10 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-zinc-600/5 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-orange-500 uppercase">
            HUBUNGI KONTRAKTOR PROFESIONAL
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight uppercase">
            SIAP MEMULAI PROYEK IMPIAN ANDA?
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed italic">
            Gratis konsultasi teknis, estimasi RAB, dan survey lokasi langsung di area Tangerang Selatan dan sekitarnya. Jangan tunda pembangunan aset berharga keluarga Anda.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/6285777106466"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-750 px-8 py-4 text-xs font-bold tracking-widest text-white uppercase transition-all shadow-lg hover:shadow-orange-600/25 w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4" />
              <span>KONSULTASI WHATSAPP SEKARANG</span>
            </a>
            <button
              onClick={onNavigateToContact}
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-700 hover:border-white px-8 py-4 text-xs font-bold tracking-widest text-zinc-300 hover:text-white uppercase transition-all w-full sm:w-auto"
            >
              <span>ISI FORMULIR HUBUNGI</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
