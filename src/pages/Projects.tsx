/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { MessageSquare, Calendar, MapPin, HardHat, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS_DATA } from "../data/staticData";
import { Project } from "../types";
import BeforeAfterSlider from "../components/BeforeAfterSlider";

export default function Projects() {
  return (
    <div className="w-full bg-zinc-950 text-white pb-20">
      {/* Page Header (Full orange background with decorative blur effects) */}
      <section className="relative overflow-hidden bg-orange-600 py-16 md:py-24 px-4">
        {/* Blur Decorative Orbs */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 rounded-full bg-orange-500/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 rounded-full bg-zinc-950/20 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-orange-200 uppercase">
            REKOR JEJAK LANGKAH KAMI
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase font-sans">
            PORTOFOLIO PROYEK UMAIS
          </h1>
          <p className="text-orange-100 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Menghadirkan detail pengerjaan konstruksi nyata dari awal kondisi sebelum dibongkar (Before) hingga penyelesaian paripurna (After), lengkap dengan visualisasi galeri pendukungnya.
          </p>
        </div>
      </section>

      {/* Projects List Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-32">
        {PROJECTS_DATA.map((project, idx) => (
          <div key={project.id}>
            <ProjectItem project={project} index={idx} />
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="max-w-5xl mx-auto px-4 text-center mt-12">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 space-y-6">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
            INGIN HASIL SEPERTI INI?
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase">
            HUBUNGI KAMI UNTUK EVALUASI DAN SURVEY LOKASI LENGKAP
          </h2>
          <p className="text-zinc-400 text-xs max-w-2xl mx-auto">
            Kami siap mewujudkan hunian kokoh berkinerja tinggi yang presisi. Klik tombol di bawah untuk konsultasi design & budget gratis langsung dengan CEO Ir. Hendra Wijaya.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/6285777106466"
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-orange-600 hover:bg-orange-750 text-white px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all shadow-lg hover:shadow-orange-600/20"
            >
              <MessageSquare className="w-4 h-4" />
              <span>AJUKAN PERENCANAAN SEKARANG</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// Separate component for Project Item to handle individual galleries and slider interval resets elegantly
function ProjectItem({ project, index }: { project: Project; index: number }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [resetKey, setResetKey] = useState(0); // Used to clear & restart the interval timer dynamically

  // Auto-Slide Gallery Carousel Logic (3 seconds interval)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % project.gallery.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [resetKey, project.gallery.length]);

  // Handle Manual Controls and reset timer
  const handlePrev = () => {
    setActiveImageIdx((prev) => (prev === 0 ? project.gallery.length - 1 : prev - 1));
    setResetKey((prev) => prev + 1); // Mutating resetKey trigger effect re-run
  };

  const handleNext = () => {
    setActiveImageIdx((prev) => (prev + 1) % project.gallery.length);
    setResetKey((prev) => prev + 1); // Mutating resetKey trigger effect re-run
  };

  // Staggered items positioning
  const isEven = index % 2 === 0;

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 ${isEven ? "" : "lg:flex-row-reverse"}`}>
      {/* LEFT: Project info (Info Proyek - Kiri/Desktop - takes 5 cols) */}
      <div className={`lg:col-span-5 space-y-6 flex flex-col justify-center ${isEven ? "lg:order-1" : "lg:order-2"}`}>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-orange-500 font-mono text-[10px] font-extrabold uppercase bg-orange-650/10 w-fit px-3 py-1 rounded">
            <HardHat className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black tracking-tight text-white uppercase">
            {project.title}
          </h3>
        </div>

        {/* Challenge & Solution: Brief and italic description */}
        <div className="space-y-4 border-l-2 border-orange-600 pl-4 py-1">
          <p className="text-zinc-300 text-xs italic leading-relaxed">
            <span className="font-bold text-white uppercase text-2xs block not-italic tracking-wider mb-1">TANTANGAN PROYEK:</span>
            “{project.challenge}”
          </p>
          <p className="text-zinc-300 text-xs italic leading-relaxed">
            <span className="font-bold text-orange-500 uppercase text-2xs block not-italic tracking-wider mb-1">SOLUSI PILIHAN KAMI:</span>
            “{project.solution}”
          </p>
        </div>

        {/* Mini meta-data grid */}
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-900 text-3xs text-zinc-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-orange-500" />
            <div>
              <span className="block text-zinc-600 uppercase font-mono font-semibold">LOKASI</span>
              <span className="font-semibold text-zinc-300">{project.location}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-orange-500" />
            <div>
              <span className="block text-zinc-600 uppercase font-mono font-semibold">DURASI</span>
              <span className="font-semibold text-zinc-300">{project.duration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Visual (Visual Proyek - Kanan/Desktop - takes 7 cols - if mobile vertical layout) */}
      <div className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
        {/* Top: Before After Slider */}
        <div className="w-full">
          <BeforeAfterSlider
            beforeUrl={project.beforeUrl}
            afterUrl={project.afterUrl}
            heightClass="aspect-[16/10] sm:aspect-video"
          />
        </div>

        {/* Bottom: Auto-Slide Carousel of 3 images */}
        <div className="space-y-4 bg-zinc-900/60 border border-zinc-850 p-4 rounded-xl">
          <div className="relative overflow-hidden rounded-lg aspect-[16/9] w-full bg-zinc-800">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImageIdx}
                src={project.gallery[activeImageIdx]}
                alt={`${project.title} gallery thumbnail`}
                loading="lazy"
                decoding="async"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Little number tag */}
            <div className="absolute bottom-3 right-3 z-10 rounded bg-black/75 px-2.5 py-1 text-3xs font-mono font-bold text-white tracking-widest backdrop-blur-2xs">
              {activeImageIdx + 1} / {project.gallery.length}
            </div>
          </div>

          {/* Active indicator dots & permanent controls underneath as requested */}
          <div className="flex items-center justify-between pt-2 border-t border-zinc-850/60">
            {/* Nav dots */}
            <div className="flex gap-1.5">
              {project.gallery.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => {
                    setActiveImageIdx(dotIdx);
                    setResetKey((prev) => prev + 1);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeImageIdx === dotIdx ? "bg-orange-500 w-5" : "bg-zinc-700 w-2 hover:bg-zinc-500"
                  }`}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>

            {/* Permanent Buttons (No hover to appear) */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
                aria-label="Previous gallery image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
                aria-label="Next gallery image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
