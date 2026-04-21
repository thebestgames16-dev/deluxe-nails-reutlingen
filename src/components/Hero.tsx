"use client";
import { motion } from "motion/react";
import { ChevronDown, MessageCircle } from "lucide-react";

const WA_URL =
  "https://wa.me/4971211394645?text=Hallo,%20ich%20m%C3%B6chte%20einen%20Termin%20bei%20Deluxe%20Nails%20vereinbaren";

const titleChars = "DELUXE NAILS".split("");

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video / Fallback */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        {/* Video-Datei hier einfügen wenn vorhanden */}
      </video>

      {/* Warm overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(42,36,32,0.72) 0%, rgba(92,46,58,0.55) 50%, rgba(42,36,32,0.78) 100%)",
        }}
      />

      {/* Parallax grain texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Stagger letter animation */}
        <div className="flex justify-center gap-[0.05em] overflow-hidden mb-4" aria-label="Deluxe Nails">
          {titleChars.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading font-bold text-white tracking-[0.15em]"
              style={{
                fontSize: "clamp(2.5rem, 8vw, 6rem)",
                textShadow: "0 2px 20px rgba(0,0,0,0.3)",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="w-24 h-[2px] mx-auto mb-6"
          style={{ background: "linear-gradient(90deg, transparent, #D4A574, transparent)" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="text-white/85 text-base md:text-xl tracking-[0.2em] uppercase mb-12 font-light"
        >
          Nagelstudio Reutlingen &nbsp;•&nbsp; Seit Jahren Ihr Vertrauen
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#kontakt"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full font-semibold tracking-widest uppercase text-sm text-white cursor-pointer"
            style={{ background: "linear-gradient(135deg, #8B6F47, #D4A574)" }}
          >
            Termin vereinbaren
          </motion.a>

          <motion.a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full font-semibold tracking-widest uppercase text-sm flex items-center justify-center gap-2 cursor-pointer border-2 border-white/60 text-white hover:border-[#D4A574] hover:text-[#D4A574] transition-colors"
          >
            <MessageCircle size={18} />
            WhatsApp
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs tracking-[0.3em] uppercase">Scrollen</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ChevronDown size={20} className="text-[#D4A574]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
