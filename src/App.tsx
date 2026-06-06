/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Pages
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import AboutUs from "./pages/AboutUs";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";

// Types
import { Article } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Helper page switcher with motion fade-in and exit transitions
  const renderPage = () => {
    if (selectedArticle) {
      return (
        <ArticleDetail 
          article={selectedArticle} 
          onBack={() => {
            setSelectedArticle(null);
          }} 
        />
      );
    }

    switch (activeTab) {
      case "home":
        return (
          <Home
            setActiveTab={setActiveTab}
            setSelectedArticle={(art) => {
              setSelectedArticle(art);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onNavigateToContact={() => {
              setActiveTab("contact");
              setSelectedArticle(null);
            }}
          />
        );
      case "projects":
        return <Projects />;
      case "services":
        return <Services />;
      case "about":
        return <AboutUs />;
      case "faq":
        return <FAQ />;
      case "articles":
        return (
          <Articles
            onSelectArticle={(art) => {
              setSelectedArticle(art);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        );
      case "contact":
        return <Contact />;
      default:
        return (
          <Home
            setActiveTab={setActiveTab}
            setSelectedArticle={setSelectedArticle}
            onNavigateToContact={() => setActiveTab("contact")}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col font-sans antialiased selection:bg-orange-600 selection:text-white">
      {/* Scroll to Top Manager */}
      <ScrollToTop trigger={selectedArticle ? `article-${selectedArticle.id}` : activeTab} />

      {/* Navigation Header */}
      <Navbar
        activeTab={selectedArticle ? "home" : activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedArticle(null);
        }}
        onNavigateToContact={() => {
          setActiveTab("contact");
          setSelectedArticle(null);
        }}
      />

      {/* Main Feature View Port Container with Framer Motion Transition */}
      <main className="flex-1 w-full bg-zinc-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedArticle ? `article-${selectedArticle.id}` : activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Navigation quick indices */}
      <Footer
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedArticle(null);
        }}
      />

      {/* Floating Sticky Whatsapp Contact Action Ball */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-40 hidden sm:block"
      >
        <a
          href="https://wa.me/6285777106466?text=Halo%2520Umais%2520Construction%252C%2520saya%2520ingin%2520bertanya%2520mengenai%2520estimasi%2520biaya%2520konstruksi%2520dan%2520jadwal%2520survey%2520lokasi."
          target="_blank"
          referrerPolicy="no-referrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 hover:bg-orange-750 text-white shadow-2xl transition-transform duration-300 hover:scale-110 active:scale-95 group relative border border-orange-500/40"
        >
          {/* Pulsing effect */}
          <span className="absolute inset-0 rounded-full bg-orange-500/30 animate-pulse pointer-events-none" />
          <MessageSquare className="h-6 w-6 relative z-10" />

          {/* Quick WA hover text bubble */}
          <span className="absolute right-16 scale-0 bg-zinc-900 border border-zinc-800 text-white text-[10px] font-bold tracking-wider px-3.5 py-1.5 rounded-lg whitespace-nowrap group-hover:scale-100 transition-all duration-300 origin-right uppercase">
            Tanya Wa Jasa Kami
          </span>
        </a>
      </motion.div>
    </div>
  );
}

