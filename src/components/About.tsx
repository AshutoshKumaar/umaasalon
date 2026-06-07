"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const highlights = [
  "Bridal Makeup",
  "Party Makeup",
  "Hair Styling",
  "Skin Care",
  "Mehendi Training",
  "Professional Beauty Services",
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-zinc-950 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Images Layout */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            {/* Visual background element */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-rose-100/50 dark:bg-rose-950/10 rounded-full filter blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-purple-100/50 dark:bg-purple-950/10 rounded-full filter blur-2xl pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[440px] aspect-[4/3] sm:aspect-square rounded-3xl p-3 bg-gradient-to-tr from-rose-100 to-purple-100 dark:from-zinc-900 dark:to-zinc-800 shadow-xl"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
                <Image
                  src="/about.png"
                  alt="U & MAA Beauty Parlour Luxury Salon Interior"
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 100vw, 440px"
                />
              </div>

              {/* Floating overlay badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-r from-rose-500 to-purple-600 text-white p-5 sm:p-6 rounded-2xl shadow-xl max-w-[200px]"
              >
                <p className="text-3xl font-extrabold mb-1">100%</p>
                <p className="text-[10px] font-bold tracking-wide uppercase text-rose-100 leading-tight">
                  Women Owned & Operated
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8 text-left"
          >
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rose-500 dark:text-rose-400">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white leading-tight">
                Embrace Your Natural Glow With Our Professional Care
              </h2>
              <p className="text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                Located in the heart of Katihar, Bihar, <strong className="font-semibold text-zinc-800 dark:text-zinc-200">U & MAA Beauty Parlour</strong> is a premier, 
                women-owned beauty salon dedicated to bringing out your inner radiance. 
                For over 5 years, we have provided an oasis of relaxation and style, offering 
                highly specialized bridal makeup, hair designs, and skin therapies using world-class cosmetic brands.
              </p>
              <p className="text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                We take pride in fostering an inclusive environment, run entirely by certified 
                female professionals who understand the art of modern aesthetics and traditional Indian bridal styles.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-center gap-3 group"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200/50 dark:border-rose-800/30 text-rose-500 dark:text-rose-400 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all duration-300">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-zinc-800 dark:text-zinc-200 text-sm font-medium tracking-wide group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                    {highlight}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-rose-500 dark:text-rose-400 hover:text-rose-600 dark:hover:text-rose-300 font-semibold text-sm transition-all hover:gap-3 cursor-pointer"
              >
                <span>Explore Our Services</span>
                <span className="text-lg">→</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
