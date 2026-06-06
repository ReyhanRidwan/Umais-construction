/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { HelpCircle, ChevronDown, Coins, Calendar, HardHat, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS_DATA } from "../data/staticData";

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState<"Semua" | "Layanan" | "Biaya" | "Waktu">("Semua");
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});

  const categories = [
    { id: "Semua", label: "SEMUA PERTANYAAN", icon: FileText },
    { id: "Layanan", label: "LAYANAN KONTRAKTOR", icon: HardHat },
    { id: "Biaya", label: "BIAYA & RAB", icon: Coins },
    { id: "Waktu", label: "WAKTU & PENGERJAAN", icon: Calendar }
  ] as const;

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredFaqs = FAQS_DATA.filter(
    (faq) => selectedCategory === "Semua" || faq.category === selectedCategory
  );

  return (
    <div className="w-full bg-zinc-950 text-white min-h-screen pb-20">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-zinc-950 border-b border-zinc-900 py-16 md:py-24 px-4 text-center">
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
            INFORMASI LENGKAP KLIEN
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase font-sans">
            TANYA JAWAB (FAQ)
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Menjawab keraguan Anda mengenai tarif pembangunan, legalitas Kontraktor, sistem pembayaran termin progres, hingga komitmen denda keterlambatan kami.
          </p>
        </div>
      </section>

      {/* Accordion Categorized container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 space-y-10">
        {/* Category filtering pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 rounded-xl py-3 px-4.5 text-xs font-bold tracking-wider transition-all uppercase border ${
                  isSelected
                    ? "bg-orange-600 border-orange-500 text-white shadow-lg"
                    : "bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white hover:bg-zinc-850"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Minimalist Accordion block */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq, index) => {
              const isOpen = !!openAccordions[faq.id];

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-zinc-900 border border-zinc-850 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left transition-colors"
                  >
                    <div className="flex items-start gap-3.5">
                      <HelpCircle className="w-4.5 h-4.5 text-orange-500 shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm font-black tracking-wide text-zinc-200 uppercase leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <div className={`ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-850 text-orange-500 transition-transform duration-300 ${isOpen ? "rotate-180 bg-orange-600/10" : ""}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="p-5 pt-0 border-t border-zinc-850/60 pl-13 text-xs md:text-neutral-300 text-zinc-400 leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Support Section card */}
        <div className="bg-zinc-900/40 border border-zinc-850 rounded-2xl p-6 text-center space-y-4 mt-16">
          <h3 className="text-white text-base font-black uppercase">Punya Pertanyaan Lain yang Belum Terjawab?</h3>
          <p className="text-zinc-500 text-3xs leading-relaxed max-w-xl mx-auto">
            Tim layanan help desk kontraktor sipil kami siaga berinteraksi menjawab seluruh detail teknis perbaikan dinding basah, kekuatan cor slump beton, maupun estimasi harga material khusus Anda.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/6285777106466?text=Halo%20Umais%20Construction%2C%20saya%20memiliki%20pertanyaan%20mengenai%20layanan%20pembangunan%20rumah."
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-750 px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-all shadow-md"
            >
              <span>Hubungi Konsultan Kami Via WA</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
