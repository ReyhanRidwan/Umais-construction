/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, User, Clock, ArrowLeft, Share2, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import { Article } from "../types";

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
}

export default function ArticleDetail({ article, onBack }: ArticleDetailProps) {
  // Share helper
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href
      }).catch(console.error);
    } else {
      // Copy to clipboard fallback
      navigator.clipboard.writeText(window.location.href);
      alert("Tautan artikel berhasil disalin ke papan klip!");
    }
  };

  return (
    <div className="w-full bg-zinc-950 text-white min-h-screen pb-20">
      {/* Return Navigation */}
      <div className="max-w-4xl mx-auto px-4 pt-8 md:pt-12">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-orange-500 font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {/* Main Container */}
      <article className="max-w-4xl mx-auto px-4 mt-8 space-y-10">
        
        {/* Header Block of metadata */}
        <div className="space-y-4">
          <span className="text-3xs font-mono font-bold tracking-[0.25em] text-orange-500 uppercase">
            {article.category}
          </span>
          <h1 className="text-2xl md:text-4xl font-black text-white uppercase leading-snug tracking-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3.5 pt-4 border-t border-b border-zinc-900 py-4 text-4xs text-zinc-450 font-mono">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-orange-500" />
              <span>Oleh: <b className="text-zinc-300 font-bold uppercase">{article.author}</b></span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-orange-500" />
              <span>{article.publishedAt}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-500" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>

        {/* Hero image with fixed aspect ratio container and bg-zinc-800 placeholder as requested */}
        <div className="aspect-[21/9] bg-zinc-800 w-full rounded-2xl overflow-hidden border border-zinc-850">
          <img
            src={article.imageUrl}
            alt={article.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content body formatted carefully */}
        <div className="prose prose-invert prose-orange max-w-none text-xs md:text-sm text-zinc-300 leading-relaxed font-medium space-y-6">
          {/* Format custom block delimiters because of lack of markdown parser */}
          {article.content.split("\n\n").map((paragraph, pIdx) => {
            const cleanPara = paragraph.trim();
            if (!cleanPara) return null;

            // Handle subheading line if it starts with '###'
            if (cleanPara.startsWith("###")) {
              return (
                <h3 key={pIdx} className="text-lg md:text-xl font-black text-white uppercase tracking-tight font-sans pt-4">
                  {cleanPara.replace("###", "").trim()}
                </h3>
              );
            }

            // Handle horizontal rule
            if (cleanPara === "---") {
              return <hr key={pIdx} className="border-t border-zinc-900 my-6" />;
            }

            // Handle un-ordered lists
            if (cleanPara.startsWith("*")) {
              const listLines = cleanPara.split("\n");
              return (
                <ul key={pIdx} className="list-disc pl-5 space-y-2 text-zinc-400">
                  {listLines.map((line, lIdx) => (
                    <li key={lIdx} className="text-xs">
                      {line.replace("*", "").trim().replace(/\*\*([^*]+)\*\*/g, "$1")}
                    </li>
                  ))}
                </ul>
              );
            }

            // Regular paragraph formatting bold matches: **text** replaced with strong tags
            const processedText = cleanPara.split("**");
            return (
              <p key={pIdx} className="text-zinc-300">
                {processedText.map((chunk, cIdx) => (
                  cIdx % 2 === 1 ? <strong key={cIdx} className="text-orange-500 font-extrabold">{chunk}</strong> : chunk
                ))}
              </p>
            );
          })}
        </div>

        {/* Foot Action Buttons (share on socials & check-in CTA) */}
        <div className="pt-10 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-white text-xs font-bold uppercase mb-1">Butuh Konsultasi Sesuai Artikel Ini?</h4>
            <p className="text-zinc-500 text-3xs">Tanyakan langsung pada ahlinya di layanan resmi survei kami.</p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-5 py-3.5 text-xs font-bold text-zinc-300 hover:text-white uppercase transition-all shrink-0 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Bagikan</span>
            </button>
            <a
              href={`https://wa.me/6285777106466?text=${encodeURIComponent(
                `Halo Umais Construction, saya baru membaca artikel "${article.title}". Saya tertarik ingin berkonsultasi mengenai pembangunan di tempat saya.`
              )}`}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-750 px-6 py-3.5 text-xs font-bold text-white uppercase transition-all shadow-md w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4" />
              <span>KONSULTASI TELEPON</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
