"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Review = {
  name: string;
  role: string;
  text: string;
  rating: number;
};

const reviews: Review[] = [
  {
    name: "Pooja Sharma",
    role: "Happy Bride",
    text: "U & MAA did my makeup for my wedding, and I was absolutely thrilled. The HD airbrush makeup looked so natural and lasted all night. Highly recommend their bridal packages!",
    rating: 5,
  },
  {
    name: "Neha Raj",
    role: "Mehendi Academy Alumna",
    text: "I completed the Advanced Bridal Mehendi course here. The instructors are so patient and teach the cone pressure techniques from scratch. Now I am successfully taking my own clients!",
    rating: 5,
  },
  {
    name: "Priya Gupta",
    role: "Regular Salon Client",
    text: "Their O3+ facial and hair spa services are fantastic. The staff is so polite and the hygiene standards are top-notch. It's the best salon for women in Katihar.",
    rating: 5,
  },
  {
    name: "Riya Sinha",
    role: "Bridesmaid / Party Makeup",
    text: "I got party makeup done for my brother's wedding. They gave me a gorgeous, glowing look that matched my lehenga perfectly. Received so many compliments!",
    rating: 5,
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = useCallback(() => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  }, []);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [handleNext]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section
      id="reviews"
      className="py-24 bg-white dark:bg-zinc-950 overflow-hidden relative"
    >
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-rose-100/40 dark:bg-rose-950/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Rating Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex flex-col items-center gap-1.5 px-6 py-3 rounded-2xl bg-rose-50/50 dark:bg-zinc-900/60 border border-rose-100/50 dark:border-zinc-800 shadow-sm mb-12"
        >
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="text-sm font-extrabold text-zinc-800 dark:text-zinc-200">
            5.0 Rating • Local Customer Favorites
          </p>
        </motion.div>

        {/* Title */}
        <div className="space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rose-500 dark:text-rose-400">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            What Our Clients Say
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[260px] sm:min-h-[220px] flex items-center justify-center">
          
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full max-w-2xl px-6 sm:px-12 flex flex-col items-center space-y-6"
            >
              <Quote className="w-10 h-10 text-rose-300 dark:text-rose-600/50 flex-shrink-0" />
              
              <p className="text-base sm:text-xl text-zinc-700 dark:text-zinc-300 font-light leading-relaxed italic">
                &ldquo;{reviews[index].text}&rdquo;
              </p>

              <div className="text-center">
                <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                  {reviews[index].name}
                </h4>
                <p className="text-xs text-rose-500 dark:text-rose-400 font-medium uppercase tracking-wider mt-0.5">
                  {reviews[index].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-0 p-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-rose-400 transition-colors focus:outline-none shadow-sm cursor-pointer"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-0 p-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-rose-400 transition-colors focus:outline-none shadow-sm cursor-pointer"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === index
                  ? "w-6 bg-gradient-to-r from-rose-500 to-purple-600"
                  : "bg-rose-200 dark:bg-zinc-800 hover:bg-rose-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
