"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import MehendiClasses from "@/components/MehendiClasses";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Stats from "@/components/Stats";
import LocationMap from "@/components/LocationMap";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Small preloader timer for luxury logo fade-in
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 bg-zinc-950 flex flex-col items-center justify-center text-center px-4"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [0.8, 1.05, 1], opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-20 h-20 rounded-full border border-rose-500/20 flex items-center justify-center mx-auto bg-rose-500/5 shadow-[0_0_50px_rgba(244,63,94,0.15)]"
              >
                <Sparkles className="w-8 h-8 text-rose-500 animate-pulse" />
              </motion.div>
              <div className="space-y-1">
                <motion.h1
                  initial={{ letterSpacing: "0.2em", opacity: 0 }}
                  animate={{ letterSpacing: "0.15em", opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.2 }}
                  className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-purple-400 bg-clip-text text-transparent uppercase"
                >
                  U & MAA
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="text-[10px] tracking-[0.25em] font-medium text-zinc-400 uppercase"
                >
                  Beauty Parlour
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <About />
          <Services />
          <MehendiClasses />
          <Gallery />
          <Reviews />
          <Stats />
          <LocationMap />
          <Contact />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </>
  );
}
