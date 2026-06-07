"use client";

import Image from "next/image";
import { Sparkles, Phone, Calendar, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Floating beauty items config
const floatingItems = [
  { type: "sparkle", top: "12%", left: "8%", delay: 0, size: 24 },
  { type: "sparkle", top: "75%", left: "15%", delay: 1.5, size: 18 },
  { type: "petal", top: "25%", left: "85%", delay: 0.5, size: 30, rotate: 45 },
  { type: "petal", top: "65%", left: "78%", delay: 2, size: 22, rotate: -30 },
  { type: "mehendi", top: "45%", left: "5%", delay: 1, size: 40, opacity: 0.15 },
  { type: "mehendi", top: "15%", left: "70%", delay: 2.5, size: 45, opacity: 0.12 },
  { type: "sparkle", top: "50%", left: "90%", delay: 0.8, size: 20 },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const textY = useTransform(scrollY, [0, 500], [0, 100]);
  const imageY = useTransform(scrollY, [0, 500], [0, -40]);
  const bgY = useTransform(scrollY, [0, 500], [0, 50]);

  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-tr from-rose-50 via-purple-50/30 to-rose-100/30 dark:from-zinc-950 dark:via-purple-950/10 dark:to-zinc-900"
    >
      {/* Animated Background Gradients */}
      <motion.div 
        style={{ y: bgY }}
        className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none"
      >
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-rose-300 dark:bg-rose-900/30 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-300 dark:bg-purple-900/30 blur-[120px]" />
      </motion.div>

      {/* Floating Elements */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {floatingItems.map((item, idx) => (
          <motion.div
            key={idx}
            style={{
              position: "absolute",
              top: item.top,
              left: item.left,
            }}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: [0, -15, 0],
              opacity: item.opacity || [0.4, 0.8, 0.4],
              rotate: item.rotate ? [item.rotate, item.rotate + 15, item.rotate] : [0, 360, 0]
            }}
            transition={{
              duration: item.type === "mehendi" ? 12 : 6,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            }}
            className="text-rose-300 dark:text-rose-500/50"
          >
            {item.type === "sparkle" && (
              <Sparkles className="text-rose-400/80 dark:text-rose-400/50" style={{ width: item.size, height: item.size }} />
            )}
            {item.type === "petal" && (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-rose-300/60 dark:text-rose-500/40"
              >
                <path d="M12 2C12 2 4 10 4 14C4 18.42 7.58 22 12 22C16.42 22 20 18.42 20 14C20 10 12 2 12 2Z" />
              </svg>
            )}
            {item.type === "mehendi" && (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 100 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-purple-400/40 dark:text-purple-400/20"
              >
                <circle cx="50" cy="50" r="15" />
                <path d="M50 20 C 60 35, 40 35, 50 20 Z" />
                <path d="M50 80 C 60 65, 40 65, 50 80 Z" />
                <path d="M20 50 C 35 60, 35 40, 20 50 Z" />
                <path d="M80 50 C 65 60, 65 40, 80 50 Z" />
                <path d="M28 28 C 42 38, 38 42, 28 28 Z" fill="none" />
                <path d="M72 72 C 58 62, 62 58, 72 72 Z" fill="none" />
                <path d="M72 28 C 58 38, 62 42, 72 28 Z" fill="none" />
                <path d="M28 72 C 42 62, 38 58, 28 72 Z" fill="none" />
              </svg>
            )}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <motion.div 
            style={{ y: textY }}
            className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/30 border border-rose-200/50 dark:border-rose-800/30 text-rose-600 dark:text-rose-400 text-xs sm:text-sm font-semibold tracking-wide"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Luxury Salon & Henna Institute</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1]"
              >
                Transform Your Beauty <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-rose-500 via-purple-600 to-rose-500 bg-clip-text text-transparent dark:from-rose-400 dark:via-purple-400 dark:to-rose-400">
                  With Elegance
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg lg:text-xl text-zinc-600 dark:text-zinc-300 font-light leading-relaxed"
              >
                Professional Beauty Services & Mehendi Classes in Katihar. 
                Experience premium skincare, makeup, and hair design tailored just for you.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={(e) => handleScrollTo(e, "#contact")}
                className="group relative inline-flex items-center justify-center px-8 py-3.5 rounded-full text-white font-semibold text-sm bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 shadow-lg shadow-rose-200 dark:shadow-none hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer active:scale-95"
              >
                <span className="absolute inset-0 w-full h-full bg-white/15 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Calendar className="w-4 h-4 mr-2" />
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="tel:+917908845193"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-zinc-700 dark:text-zinc-200 font-semibold text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-rose-50/50 dark:hover:bg-zinc-800/80 transition-all duration-300 cursor-pointer active:scale-95 shadow-sm"
              >
                <Phone className="w-4 h-4 mr-2 text-rose-500 animate-pulse" />
                <span>Call Now</span>
              </a>
            </motion.div>

            {/* Micro Rating */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 flex items-center justify-center lg:justify-start gap-3 text-zinc-500 dark:text-zinc-400"
            >
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-amber-400 text-lg">★</span>
                ))}
              </div>
              <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">5.0 Star Rating</span>
              <span className="text-zinc-300 dark:text-zinc-700">|</span>
              <span className="text-sm">Katihar&apos;s Preferred Salon</span>
            </motion.div>
          </motion.div>

          {/* Hero Right Visual */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Visual background rings */}
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400/20 to-purple-400/20 rounded-full filter blur-3xl opacity-60 z-0 animate-pulse-slow" />
            
            {/* Image Container with Custom Framer Motion hover */}
            <motion.div
              whileHover={{ rotateY: 3, rotateX: -3 }}
              className="relative w-full max-w-[360px] aspect-[4/5] rounded-[2.5rem] p-3 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md border border-white/60 dark:border-zinc-800/60 shadow-2xl z-10 overflow-hidden group"
            >
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-rose-50">
                <Image
                  src="/hero.png"
                  alt="U & MAA Beauty Parlour Indian Bridal Makeup"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-w-768px) 100vw, 360px"
                />
                
                {/* Subtle overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                
                {/* Floating details badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md border border-white/40 dark:border-zinc-850 shadow-lg text-zinc-900 dark:text-white">
                  <p className="text-[10px] uppercase tracking-wider text-rose-500 font-bold mb-0.5">Bridal Specialists</p>
                  <p className="text-sm font-semibold">Exquisite Makeup & Custom Hairstyles</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
