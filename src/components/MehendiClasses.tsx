"use client";

import Image from "next/image";
import { Award, BookOpen, UserCheck, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: <BookOpen className="w-5 h-5 text-rose-500" />,
    title: "Beginner Friendly",
    desc: "Starts from absolute basics: cone control, line pressure, and primary grid drawings.",
  },
  {
    icon: <UserCheck className="w-5 h-5 text-purple-500" />,
    title: "Professional Training",
    desc: "Hands-on, direct practice with certified master artist supervision & detailed critiques.",
  },
  {
    icon: <Award className="w-5 h-5 text-amber-500" />,
    title: "Certificate Support",
    desc: "Graduate with an industry-recognized certificate, empowering you to start your salon.",
  },
  {
    icon: <Star className="w-5 h-5 text-rose-500" />,
    title: "Bridal Mehendi Training",
    desc: "Learn complex groom/bride figures, traditional motifs, and heavy Indian wedding formats.",
  },
  {
    icon: <Zap className="w-5 h-5 text-purple-500" />,
    title: "Advanced Design Practice",
    desc: "Master Arabic vines, Rajasthani shading, Pakistani lines, and modern 3D illusion styles.",
  },
];

export default function MehendiClasses() {
  return (
    <section
      id="mehendi-classes"
      className="py-24 bg-white dark:bg-zinc-950 overflow-hidden relative"
    >
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-purple-100/40 dark:bg-purple-950/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Text & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8 text-left"
          >
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rose-500 dark:text-rose-400">
                Henna Academy
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white leading-tight">
                Professional Mehendi Courses & Academy
              </h2>
              <p className="text-zinc-600 dark:text-zinc-350 font-light leading-relaxed">
                Unlock your creative potential with Katihar&apos;s most sought-after Mehendi certification courses. 
                Whether you want to learn as a hobbyist or launch a lucrative career as a bridal henna artist, 
                our course syllabus provides intensive, practical training.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-6">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-2xl bg-rose-50 dark:bg-zinc-900/60 border border-rose-100/50 dark:border-zinc-800 flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                    {benefit.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Call to action */}
            <div className="pt-2">
              <a
                href="#contact"
                className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white px-8 py-3.5 rounded-full text-sm font-semibold shadow-md shadow-rose-200 dark:shadow-none hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 inline-block"
              >
                Enroll In Next Batch
              </a>
            </div>
          </motion.div>

          {/* Right: Henna Image & Drawing SVG Animation */}
          <div className="lg:col-span-5 space-y-12 relative flex flex-col items-center">
            
            {/* Self-drawing Henna SVG animation */}
            <div className="relative w-full max-w-[280px] aspect-square flex items-center justify-center p-4 border border-rose-100/50 dark:border-zinc-800 rounded-full bg-rose-50/25 dark:bg-zinc-900/20 backdrop-blur-md">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                className="text-rose-500/80 dark:text-rose-400/80"
              >
                {/* Mandala flower pattern drawing path */}
                <motion.path
                  d="M 50,50 M 50,35 C 53,42 47,42 50,35 Z M 50,50 M 50,65 C 53,58 47,58 50,65 Z M 50,50 M 35,50 C 42,53 42,47 35,50 Z M 50,50 M 65,50 C 58,53 58,47 65,50 Z M 50,50 M 40,40 C 48,45 45,48 40,40 Z M 50,50 M 60,60 C 52,55 55,52 60,60 Z M 50,50 M 60,40 C 52,45 55,48 60,40 Z M 50,50 M 40,60 C 48,55 45,52 40,60 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatType: "reverse",
                  }}
                />
                
                {/* Outer concentric lines drawing */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  strokeDasharray="2, 2"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                />
                
                <motion.path
                  d="M 50,50 M 50,22 C 58,34 42,34 50,22 Z M 50,50 M 50,78 C 58,66 42,66 50,78 Z M 50,50 M 22,50 C 34,58 34,42 22,50 Z M 50,50 M 78,50 C 66,58 66,42 78,50 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                    repeatType: "reverse",
                  }}
                />

                <circle cx="50" cy="50" r="5" className="fill-rose-500/30" />
              </svg>

              <div className="absolute text-center bg-white/90 dark:bg-zinc-900/95 border border-rose-100/50 dark:border-zinc-800 p-3 rounded-xl shadow-md pointer-events-none scale-90">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500">Live Practice</span>
                <p className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300">Intricate Detailing</p>
              </div>
            </div>

            {/* Course image mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[320px] aspect-[4/5] bg-rose-50 rounded-2xl overflow-hidden p-2 border border-rose-100/50 dark:border-zinc-850 shadow-lg"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src="/mehendi.png"
                  alt="Bridal Mehendi Art Practice U & MAA Beauty Parlour"
                  fill
                  className="object-cover"
                  sizes="(max-w-768px) 100vw, 320px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[9px] font-bold uppercase tracking-widest bg-rose-500 px-2 py-0.5 rounded">Specialty</span>
                  <h4 className="text-sm font-bold mt-1">Bridal Figure Drawing</h4>
                  <p className="text-[11px] text-zinc-300 font-light mt-0.5">Learn portrait sketches by hand</p>
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
