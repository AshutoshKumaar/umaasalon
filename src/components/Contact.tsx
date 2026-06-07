"use client";

import { useState } from "react";
import { Phone, MessageSquare, Instagram, Calendar, User, BookOpen, Clock, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Bridal Makeup",
    date: "",
    time: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const servicesList = [
    "Bridal Makeup",
    "Airbrush Bridal Makeup",
    "Party Makeup",
    "Engagement Makeup",
    "Hair Styling / Cuts",
    "Keratin Treatment",
    "Gold Facial / Skin Care",
    "Bridal Mehendi Art",
    "Mehendi Training Class",
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-+]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit number";
    }
    if (!formData.date) newErrors.date = "Preferred date is required";
    if (!formData.time) newErrors.time = "Preferred time is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
    }
  };

  // Construct WhatsApp URL
  const whatsappNumber = "917908845193";
  const whatsappText = `Hello U & MAA Beauty Parlour, I would like to book an appointment!
- *Name:* ${formData.name}
- *Phone:* ${formData.phone}
- *Service:* ${formData.service}
- *Date:* ${formData.date}
- *Time:* ${formData.time}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-zinc-950 overflow-hidden relative"
    >
      {/* Decorative gradient blur */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[250px] bg-rose-200/20 dark:bg-rose-950/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-rose-500 dark:text-rose-400">
            Booking & Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Schedule Your Glow Up
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm sm:text-base">
            Book an appointment online or call us directly. We will confirm your slot within 30 minutes!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">Get in Touch</h3>
              <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm leading-relaxed">
                Have questions about our bridal makeup packages, mehendi batch timings, or pricing? 
                Reach out to us via call, WhatsApp, or Instagram. We are always happy to consult.
              </p>
            </div>

            {/* Quick Contact Cards */}
            <div className="space-y-4">
              {/* Call Card */}
              <a
                href="tel:+917908845193"
                className="flex items-center gap-4 p-5 rounded-2xl bg-rose-50/50 dark:bg-zinc-900/40 border border-rose-100/30 dark:border-zinc-800/40 hover:border-rose-300 dark:hover:border-rose-800 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-rose-500 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-rose-500 tracking-wider">Call Directly</p>
                  <p className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
                    +91 79088 45193
                  </p>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/917908845193"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-emerald-50/50 dark:bg-zinc-900/40 border border-emerald-100/30 dark:border-zinc-800/40 hover:border-emerald-300 dark:hover:border-emerald-900 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">Chat on WhatsApp</p>
                  <p className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                    +91 79088 45193
                  </p>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-purple-50/50 dark:bg-zinc-900/40 border border-purple-100/30 dark:border-zinc-800/40 hover:border-purple-300 dark:hover:border-purple-800 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-purple-500 tracking-wider">Follow Lookbook</p>
                  <p className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-purple-500 dark:group-hover:text-purple-400 transition-colors">
                    @uandmaabeauty
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-rose-50/25 dark:bg-zinc-900/30 border border-rose-100/40 dark:border-zinc-800/50 p-8 sm:p-10 rounded-3xl backdrop-blur-md shadow-inner"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-white">Request an Appointment</h4>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 font-light">Fill out details below. Fields with * are mandatory.</p>
                  </div>

                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Your Name *</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Anjali Kumari"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all ${
                        errors.name ? "border-red-450 focus:ring-red-400" : "border-rose-100/50 dark:border-zinc-800"
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-red-500 font-medium">{errors.name}</p>}
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Phone Number *</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 7908845193"
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all ${
                        errors.phone ? "border-red-450 focus:ring-red-400" : "border-rose-100/50 dark:border-zinc-800"
                      }`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-500 font-medium">{errors.phone}</p>}
                  </div>

                  {/* Service Selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Select Service</span>
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border border-rose-100/50 dark:border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all"
                    >
                      {servicesList.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Date *</span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all ${
                          errors.date ? "border-red-450 focus:ring-red-400" : "border-rose-100/50 dark:border-zinc-800"
                        }`}
                      />
                      {errors.date && <p className="text-[11px] text-red-500 font-medium">{errors.date}</p>}
                    </div>

                    {/* Time */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Preferred Time *</span>
                      </label>
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-zinc-950 border text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all ${
                          errors.time ? "border-red-450 focus:ring-red-400" : "border-rose-100/50 dark:border-zinc-800"
                        }`}
                      />
                      {errors.time && <p className="text-[11px] text-red-500 font-medium">{errors.time}</p>}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white py-3.5 rounded-xl text-sm font-semibold shadow-md shadow-rose-100 dark:shadow-none hover:shadow-lg transition-all duration-300 cursor-pointer text-center active:scale-95"
                  >
                    Confirm & Proceed
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="flex justify-center">
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">Booking Details Prepared!</h3>
                    <p className="text-sm text-zinc-550 dark:text-zinc-450 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="font-semibold text-rose-500">{formData.name}</strong>. 
                      To instantly secure your slot, click the button below to submit the booking details directly to our staff on WhatsApp.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 max-w-md mx-auto">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3.5 px-6 rounded-xl text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send booking request via WhatsApp</span>
                    </a>
                    
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-zinc-500 hover:text-rose-500 underline transition-colors cursor-pointer"
                    >
                      Make another booking
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
