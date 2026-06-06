/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Landmark, Phone, Mail, MapPin, ChevronRight, MessageSquare } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Proyek Kami" },
    { id: "services", label: "Layanan Kontraktor" },
    { id: "articles", label: "Artikel & Wawasan" },
    { id: "about", label: "Tentang Kami" },
    { id: "faq", label: "FAQ & Biaya" },
    { id: "contact", label: "Hubungi Kontak" }
  ];

  return (
    <footer className="relative bg-zinc-950 border-t border-zinc-900 text-zinc-400 font-sans mt-auto">
      {/* Upper Footer section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-600 text-white">
                <Landmark className="h-5.5 w-5.5" />
              </div>
              <div>
                <span className="block font-sans font-black tracking-wider text-white text-lg leading-none uppercase">
                  UMAIS
                </span>
                <span className="block font-mono text-[9px] tracking-[0.2em] text-zinc-400 font-bold leading-none uppercase mt-0.5">
                  CONSTRUCTION
                </span>
              </div>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Jasa konstruksi sipil dan arsitektur premium di Tangerang Selatan. Kami merancang, membangun, dan merenovasi bangunan impian Anda dengan struktur kokoh dan presisi tinggi.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/6285777106466"
                target="_blank"
                referrerPolicy="no-referrer"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600/10 hover:bg-orange-600 border border-orange-600/20 px-4 py-2.5 text-orange-500 hover:text-white text-xs font-bold transition-all duration-300"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>CHAT WHATSAPP RESMI</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xs font-black tracking-widest uppercase mb-5 pb-2 border-b border-zinc-900">
              NAVIGASI CEPAT
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActiveTab(link.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="flex items-center gap-1.5 text-zinc-400 hover:text-orange-500 text-xs transition-colors py-0.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-orange-500 transition-colors" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quicklist */}
          <div>
            <h3 className="text-white text-xs font-black tracking-widest uppercase mb-5 pb-2 border-b border-zinc-900">
              LAYANAN KAMI
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                <span>Bangun Rumah Baru Dari Nol</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                <span>Renovasi Total & Parsial</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                <span>Desain Arsitektur & Interior 3D</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                <span>Manajemen Proyek & Pengawasan</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white text-xs font-black tracking-widest uppercase mb-5 pb-2 border-b border-zinc-900">
              HUBUNGI KAMI
            </h3>
            <ul className="space-y-4 text-xs text-zinc-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Jl. Gurame III G, Bambu Apus, Kec. Pamulang, Kota Tangerang Selatan, Banten 15415
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <span>+62 857-7710-6466</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <span>info@umaisconstruction.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Under Footer Bar */}
      <div className="border-t border-zinc-900 py-6 text-center text-3xs font-mono text-zinc-600">
        <p>© {currentYear} Umais Construction. All Rights Reserved. Built with strength, precision, and dedication.</p>
        <p className="mt-1">Pamulang, Tangerang Selatan, Banten.</p>
      </div>
    </footer>
  );
}
