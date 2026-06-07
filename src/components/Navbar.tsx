"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Mehendi Classes", href: "#mehendi-classes" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // height of navbar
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-lg shadow-lg border-b border-rose-100/20 dark:border-zinc-800/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="flex flex-col group cursor-pointer"
          >
            <span className="text-xl sm:text-2xl font-bold tracking-wide bg-gradient-to-r from-rose-500 via-purple-600 to-rose-500 bg-size-200 bg-clip-text text-transparent dark:from-rose-400 dark:via-purple-400 dark:to-rose-400 group-hover:scale-105 transition-transform duration-300">
              U & MAA
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.25em] font-medium text-zinc-500 dark:text-zinc-400 uppercase leading-none mt-0.5 group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
              Beauty Parlour
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-sm font-medium text-zinc-700 hover:text-rose-500 dark:text-zinc-300 dark:hover:text-rose-400 transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-500 to-purple-600 transition-all duration-350 group-hover:w-full" />
                </a>
              ))}
            </div>
            <ThemeToggle />
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md shadow-rose-200 dark:shadow-none hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-rose-50 dark:hover:bg-zinc-900 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg border-b border-rose-100/50 dark:border-zinc-800/80"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="block px-3 py-2.5 rounded-lg text-base font-medium text-zinc-700 hover:text-rose-500 hover:bg-rose-50/50 dark:text-zinc-300 dark:hover:text-rose-400 dark:hover:bg-zinc-900/50 transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-rose-100/30 dark:border-zinc-850 px-3">
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, "#contact")}
                  className="block w-full text-center bg-gradient-to-r from-rose-500 to-purple-600 text-white py-3 rounded-full text-base font-semibold shadow-md shadow-rose-200 dark:shadow-none"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
