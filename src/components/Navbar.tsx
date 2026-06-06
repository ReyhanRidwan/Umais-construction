/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Menu, X, Landmark, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNavigateToContact: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onNavigateToContact }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "projects", label: "PROJECTS" },
    { id: "services", label: "SERVICES" },
    { id: "about", label: "ABOUT US" },
    { id: "faq", label: "FAQ" },
    { id: "articles", label: "ARTIKEL" },
    { id: "contact", label: "CONTACT" }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo & Brand */}
          <div
            className="flex cursor-pointer items-center gap-2.5"
            onClick={() => handleNavClick("home")}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-600 text-white">
              <Landmark className="h-5.5 w-5.5" />
            </div>
            <div>
              <span className="block font-sans font-black tracking-wider text-white text-base md:text-lg leading-none uppercase">
                UMAIS
              </span>
              <span className="block font-mono text-[9px] tracking-[0.2em] text-zinc-400 font-bold leading-none uppercase mt-0.5">
                CONSTRUCTION
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative text-xs font-bold tracking-widest transition-colors py-2 uppercase ${
                      isActive ? "text-orange-500" : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-600"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              onClick={onNavigateToContact}
              className="flex items-center gap-2 rounded-full border border-orange-600/30 bg-orange-600/10 hover:bg-orange-600 hover:text-white hover:border-orange-600 text-orange-500 px-5 py-2.5 text-xs font-bold tracking-widest uppercase transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>KONSULTASI</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-zinc-950 border-t border-zinc-900"
          >
            <div className="space-y-1.5 px-4 pt-3 pb-6">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex w-full items-center rounded-lg px-4 py-3 text-xs font-black tracking-widest transition-colors uppercase ${
                      isActive
                        ? "bg-orange-600/10 text-orange-500 font-bold border-l-4 border-orange-600"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-zinc-900">
                <button
                  onClick={() => {
                    onNavigateToContact();
                    setIsOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-750 text-white py-3.5 text-xs font-extrabold tracking-widest uppercase shadow-md transition-all"
                >
                  <Phone className="w-4 h-4 animate-pulse" />
                  <span>HUBUNGI KAMI SEKARANG</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
