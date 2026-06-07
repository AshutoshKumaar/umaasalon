"use client";

import { MapPin, Clock, Navigation, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function LocationMap() {
  const mapQuery = "1, Lichi Bagan Rd, Near PAPRA, Durgasthan Colony, Katihar, Bihar 854105";
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <section
      id="location"
      className="py-24 bg-rose-50/10 dark:bg-zinc-900/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rose-500 dark:text-rose-400">
            Find Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Visit Our Salon
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm sm:text-base">
            Conveniently located in Katihar, Bihar. Step in for a consultation or check out our training academy space.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 p-8 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-rose-100/30 dark:border-zinc-800/40 rounded-3xl flex flex-col justify-between space-y-8 shadow-sm"
          >
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">U & MAA Beauty Parlour</h3>
              
              {/* Address */}
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm text-zinc-650 dark:text-zinc-350">
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">Our Address</p>
                  <p className="font-light leading-relaxed">
                    1, Lichi Bagan Rd, Near PAPRA,<br />
                    Durgasthan Colony,<br />
                    Katihar, Bihar 854105
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm text-zinc-650 dark:text-zinc-350">
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">Opening Hours</p>
                  <p className="font-light leading-relaxed">
                    Monday - Sunday<br />
                    10:00 AM - 08:00 PM
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm text-zinc-650 dark:text-zinc-350">
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">Phone Support</p>
                  <p className="font-light leading-relaxed">+91 79088 45193</p>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <div className="pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white py-3.5 rounded-full text-sm font-semibold shadow-md shadow-rose-200 dark:shadow-none hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions on Map</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive Map Embed */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-8 relative min-h-[350px] rounded-3xl overflow-hidden border border-rose-100/20 dark:border-zinc-800/40 shadow-sm"
          >
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="U & MAA Beauty Parlour Map Location"
              className="absolute inset-0 grayscale dark:invert-[0.9] dark:hue-rotate-[180deg] opacity-90 dark:opacity-80"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
