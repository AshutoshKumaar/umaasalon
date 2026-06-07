"use client";

import { Heart, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Pitch */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, "#home")}
              className="flex flex-col group cursor-pointer w-fit"
            >
              <span className="text-xl sm:text-2xl font-bold tracking-wide bg-gradient-to-r from-rose-400 to-purple-400 bg-clip-text text-transparent">
                U & MAA
              </span>
              <span className="text-[9px] tracking-[0.25em] font-medium text-zinc-500 uppercase leading-none mt-0.5 group-hover:text-rose-450 transition-colors">
                Beauty Parlour
              </span>
            </a>
            <p className="text-sm font-light text-zinc-500 max-w-sm leading-relaxed">
              Katihar&apos;s premier luxury salon and bridal academy. Helping you look your absolute best for life&apos;s special milestones since 2021.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleScrollTo(e, "#services")}
                  className="hover:text-rose-400 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#mehendi-classes"
                  onClick={(e) => handleScrollTo(e, "#mehendi-classes")}
                  className="hover:text-rose-400 transition-colors"
                >
                  Mehendi Classes
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => handleScrollTo(e, "#gallery")}
                  className="hover:text-rose-400 transition-colors"
                >
                  Lookbook Gallery
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => handleScrollTo(e, "#reviews")}
                  className="hover:text-rose-400 transition-colors"
                >
                  Client Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Support Contacts */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Connect</h4>
            <div className="text-sm font-light space-y-2">
              <p>1, Lichi Bagan Rd, Durgasthan Colony, Katihar, Bihar 854105</p>
              <p className="font-semibold text-zinc-350">Call: +91 79088 45193</p>
              <p>Email: contact@uandmaabeauty.com</p>
            </div>
            
            {/* Socials */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Sub-footer */}
        <div className="mt-16 pt-8 border-t border-zinc-900 text-xs font-light text-zinc-650 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {currentYear} U & MAA Beauty Parlour. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>in Katihar, Bihar</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
