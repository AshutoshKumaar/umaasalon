"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: "Bridal" | "Hair" | "Skin" | "Mehendi" | "Salon";
  span?: string; // height aspect styling
};

const galleryItems: GalleryItem[] = [
  {
    src: "/hero.png",
    alt: "Bridal Makeover Portrait",
    title: "Luxury Bridal HD Makeup",
    category: "Bridal",
    span: "aspect-[4/5]",
  },
  {
    src: "/about.png",
    alt: "Salon Interior View",
    title: "Modern Premium Salon",
    category: "Salon",
    span: "aspect-[4/3]",
  },
  {
    src: "/gallery_makeup.png",
    alt: "Gold Eyeshadow Closeup",
    title: "Gilded Eyeshadow Detail",
    category: "Bridal",
    span: "aspect-square",
  },
  {
    src: "/mehendi.png",
    alt: "Intricate Bridal Mehendi",
    title: "Full Bridal Henna Art",
    category: "Mehendi",
    span: "aspect-[4/5]",
  },
  {
    src: "/gallery_hair.png",
    alt: "Wavy Hair Design",
    title: "Glam Hair Waves & Color",
    category: "Hair",
    span: "aspect-square",
  },
  {
    src: "/gallery_facial.png",
    alt: "Gold Facial Treatment",
    title: "Nourishing Gold Facial",
    category: "Skin",
    span: "aspect-[4/3]",
  },
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Bridal", "Mehendi", "Hair", "Skin", "Salon"];

  const filteredItems = filter === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  return (
    <section
      id="gallery"
      className="py-24 bg-rose-50/10 dark:bg-zinc-900/10 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rose-500 dark:text-rose-400">
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Salon Lookbook & Gallery
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm sm:text-base">
            Take a look at some of our real makeovers, stunning mehendi designs, and our beautiful salon environment in Katihar.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = cat === filter;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-rose-500 text-white shadow-sm"
                    : "bg-white dark:bg-zinc-900 text-zinc-650 dark:text-zinc-350 hover:bg-rose-50 dark:hover:bg-zinc-800 border border-zinc-100 dark:border-zinc-800"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`break-inside-avoid relative rounded-3xl overflow-hidden group shadow-md border border-rose-100/10 dark:border-zinc-800/40 cursor-pointer ${item.span}`}
              onClick={() => setSelectedItem(item)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-w-768px) 100vw, (max-w-1024px) 50vw, 360px"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white space-y-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-rose-400 bg-rose-950/40 border border-rose-900/30 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <h3 className="text-base font-bold">{item.title}</h3>
                  <p className="text-xs text-zinc-300 font-light flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Click to view details</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              {/* Close Button */}
              <button
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                onClick={() => setSelectedItem(null)}
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Content Panel */}
              <motion.div
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full flex flex-col items-center bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
              >
                {/* Image Frame */}
                <div className="relative w-full aspect-[4/5] sm:aspect-video max-h-[75vh]">
                  <Image
                    src={selectedItem.src}
                    alt={selectedItem.alt}
                    fill
                    className="object-contain bg-zinc-950"
                  />
                </div>

                {/* Details Footer */}
                <div className="p-6 bg-zinc-950 w-full text-left border-t border-zinc-900">
                  <span className="text-xs font-bold uppercase tracking-widest text-rose-400">
                    {selectedItem.category} Lookbook
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-light mt-1.5">
                    {selectedItem.alt} - Handcrafted by senior stylists at U & MAA Beauty Parlour. We offer complete custom styling and trial setups for brides-to-be.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
