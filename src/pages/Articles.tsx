/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen, Calendar, User, Clock, ArrowRight, Search, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ARTICLES_DATA } from "../data/staticData";
import { Article } from "../types";

interface ArticlesProps {
  onSelectArticle: (article: Article) => void;
}

export default function Articles({ onSelectArticle }: ArticlesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "Semua", label: "SEMUA WAWASAN" },
    { id: "Sipil & Konstruksi", label: "SIPIL & KONSTRUKSI" },
    { id: "Tips & Panduan", label: "TIPS & PANDUAN" },
    { id: "Arsitektur & Desain", label: "ARSITEKTUR & DESAIN" }
  ];

  // Filtering articles by category & search query
  const filteredArticles = ARTICLES_DATA.filter((art) => {
    const matchesCategory = selectedCategory === "Semua" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-zinc-950 text-white min-h-screen pb-20">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-zinc-950 border-b border-zinc-900 py-16 md:py-24 px-4 text-center">
        <div className="relative z-10 max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
            EDUKASI & INSIGHT ARSITEKTUR
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase font-sans">
            ARTIKEL & JURNAL SIPIL
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Kumpulan artikel edukatif, panduan teknis konstruksi, tips hemat anggaran renovasi, serta tren arsitektur terkini dari tim insinyur senior Umais Construction.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        
        {/* Search & Categories Nav Grid */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 border-b border-zinc-905 pb-8">
          {/* Categories Pill list */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-xl py-3 px-4.5 text-xs font-bold tracking-wider transition-all uppercase border cursor-pointer ${
                    isSelected
                      ? "bg-orange-600 border-orange-500 text-white shadow-lg"
                      : "bg-zinc-900 border-zinc-850 text-zinc-400 hover:text-white hover:bg-zinc-850"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Bar Input Container */}
          <div className="relative w-full md:max-w-xs shrink-0">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari artikel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-zinc-300 placeholder-zinc-500 focus:border-orange-500 outline-none text-xs transition-colors"
            />
          </div>
        </div>

        {/* Articles Grid container */}
        <AnimatePresence mode="popLayout">
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="group bg-zinc-900/45 border border-zinc-850 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-zinc-750 transition-all shadow-md"
                >
                  {/* Aspect Ratio Box with bg layer */}
                  <div className="relative w-full aspect-[16/10] bg-zinc-800 overflow-hidden cursor-pointer" onClick={() => onSelectArticle(article)}>
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Category Label Overlay */}
                    <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-xs border border-zinc-800 px-3 py-1 rounded-md">
                      <span className="text-[9px] font-mono font-bold tracking-wider text-orange-500 uppercase">
                        {article.category}
                      </span>
                    </div>
                  </div>

                  {/* Text Details Box */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      {/* Meta stats */}
                      <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-orange-600/70" />
                          <span>{article.publishedAt}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-orange-600/70" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      {/* Title heading */}
                      <h3 
                        onClick={() => onSelectArticle(article)}
                        className="text-sm md:text-base font-black tracking-tight text-white uppercase leading-snug hover:text-orange-500 transition-colors line-clamp-2 cursor-pointer pt-1"
                      >
                        {article.title}
                      </h3>

                      {/* Excerpt body line-clamp */}
                      <p className="text-zinc-400 text-3xs md:text-xs leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    {/* CTA footer border top */}
                    <div className="pt-4 border-t border-zinc-850/60 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-4xs font-mono text-zinc-400">
                        <User className="w-3 h-3 text-orange-500" />
                        <span>Oleh: <strong className="font-bold text-zinc-300">{article.author}</strong></span>
                      </div>

                      <button
                        onClick={() => onSelectArticle(article)}
                        className="inline-flex items-center gap-1.5 text-[10px] font-bold text-orange-500 hover:text-orange-400 uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <span>Mulai Baca</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-zinc-900/20 border border-zinc-850/60 rounded-2xl space-y-3"
            >
              <FileText className="w-10 h-10 text-zinc-650 mx-auto" />
              <h3 className="text-sm font-bold text-zinc-400 uppercase">Tidak Ada Artikel Terkait</h3>
              <p className="text-zinc-500 text-3xs max-w-xs mx-auto">
                Coba sesuaikan kata kunci pencarian Anda atau periksa kategori filter yang aktif.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
