"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Scissors, Heart, Flame } from "lucide-react";

type ServiceItem = {
  name: string;
  price: string;
  desc: string;
  popular?: boolean;
};

type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
  items: ServiceItem[];
};

const servicesData: Category[] = [
  {
    id: "makeup",
    name: "Bridal & Makeup",
    icon: <Sparkles className="w-4 h-4" />,
    items: [
      { name: "Elite Bridal HD Makeup", price: "₹7,999", desc: "Flawless HD finish using premium brands. Includes draping & hairstyling.", popular: true },
      { name: "Airbrush Bridal Masterpiece", price: "₹11,999", desc: "Long-lasting, sweat-proof airbrush makeup for high-definition photography.", popular: false },
      { name: "Glam Party Makeup", price: "₹1,999", desc: "Stunning evening look for party guests, bridesmaids, or celebrations.", popular: false },
      { name: "Engagement & Sangeet Glow", price: "₹3,499", desc: "Radiant, soft makeup optimized for daytime and indoor studio lighting.", popular: true },
    ],
  },
  {
    id: "hair",
    name: "Hair Styling",
    icon: <Scissors className="w-4 h-4" />,
    items: [
      { name: "Luxe Hair Spa & Therapy", price: "₹999+", desc: "Deep conditioning & structural nourishment for dry, damaged hair.", popular: false },
      { name: "Keratin Smooth Treatment", price: "₹3,499+", desc: "Premium keratin infusion to remove frizz and deliver smooth, straight hair.", popular: true },
      { name: "Designer Cut & Blow Dry", price: "₹499", desc: "Trendy haircuts customized to frame your face, completed with volume blowdry.", popular: false },
      { name: "Advanced Curls & Styling", price: "₹799", desc: "Elegant braids, hollywood waves, or updos for special events.", popular: false },
    ],
  },
  {
    id: "skin",
    name: "Skin & Facial",
    icon: <Heart className="w-4 h-4" />,
    items: [
      { name: "Signature Gold Radiance Facial", price: "₹1,499", desc: "Deep exfoliation & gold dust massage for timeless bridal skin glow.", popular: true },
      { name: "O3+ Luxury Brightening Treatment", price: "₹1,999", desc: "Premium skin-corrective therapy targeting tan removal & dark spot reduction.", popular: false },
      { name: "Insta-Glow Clean-up & D-Tan", price: "₹699", desc: "Quick skin rejuvenation to remove pollution build-up, blackheads & tan.", popular: false },
      { name: "Organic Fruit Hydration Therapy", price: "₹999", desc: "All-natural vitamins and fruit enzymes to nourish sensitive skin.", popular: false },
    ],
  },
  {
    id: "mehendi",
    name: "Mehendi Art",
    icon: <Flame className="w-4 h-4" />,
    items: [
      { name: "Exquisite Bridal Mehendi", price: "₹2,999+", desc: "Intricate traditional designs covering elbows to fingertips and feet.", popular: true },
      { name: "Modern Arabic / Indo-Arabic", price: "₹499+", desc: "Elegant vine patterns, bold borders, and modern shading styles.", popular: false },
      { name: "Sangeet Guest Mehendi", price: "₹199 /hand", desc: "Quick, beautiful patterns for family members and event guests.", popular: false },
      { name: "Advanced Portrait Mehendi", price: "₹5,999+", desc: "Features custom bride and groom portrait figures drawn by hand.", popular: false },
    ],
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState("makeup");

  const activeCategory = servicesData.find((c) => c.id === activeTab) || servicesData[0];

  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-rose-50/20 via-purple-50/10 to-rose-50/20 dark:from-zinc-950 dark:via-zinc-900/50 dark:to-zinc-950 overflow-hidden relative"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-200/20 dark:bg-rose-950/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rose-500 dark:text-rose-400">
            Our Menu
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Exquisite Beauty Packages
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm sm:text-base">
            Select a category to view our professional salon services. We use premium, certified products for skin-friendly, long-lasting results.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {servicesData.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md shadow-rose-200 dark:shadow-none"
                    : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-350 hover:bg-rose-50 dark:hover:bg-zinc-800 border border-zinc-100 dark:border-zinc-800"
                }`}
              >
                {category.icon}
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {activeCategory.items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`relative p-6 sm:p-8 rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border hover:shadow-xl transition-all duration-350 flex flex-col justify-between group overflow-hidden ${
                    item.popular
                      ? "border-rose-300 dark:border-rose-800 shadow-md shadow-rose-100/50 dark:shadow-none"
                      : "border-rose-100/30 dark:border-zinc-800/50"
                  }`}
                >
                  {/* Background overlay on popular items */}
                  {item.popular && (
                    <div className="absolute top-0 right-0 bg-gradient-to-l from-rose-500 to-purple-600 text-white text-[10px] font-bold uppercase px-3.5 py-1 rounded-bl-xl tracking-wider">
                      Popular Choice
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-4 pr-16">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-lg font-extrabold text-rose-500 dark:text-rose-400 flex-shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-rose-100/20 dark:border-zinc-800/40 flex items-center justify-between">
                    <span className="text-xs text-zinc-400 dark:text-zinc-500">Duration: ~45-90 mins</span>
                    <a
                      href="#contact"
                      className="text-xs font-semibold text-rose-500 dark:text-rose-400 hover:text-purple-600 transition-colors inline-flex items-center gap-1 group/btn"
                    >
                      <span>Reserve Now</span>
                      <span className="group-hover/btn:translate-x-0.5 transition-transform">→</span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pricing disclaimer */}
        <div className="mt-12 text-center text-xs text-zinc-400 dark:text-zinc-500">
          * Prices are indicators and may vary based on hair length, customization request, and product choices. We offer custom quotes during consultation.
        </div>

      </div>
    </section>
  );
}
