"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { MapPin, Heart, Sparkles } from "lucide-react";

const features = [
  { icon: <MapPin size={20} />, text: "Zentrale Lage in der Kanzleistraße, Reutlingen" },
  { icon: <Heart size={20} />, text: "Gemütliche Boutique-Atmosphäre mit Holz & Roségold" },
  { icon: <Sparkles size={20} />, text: "Professionelle Behandlungen mit Liebe zum Detail" },
];

export default function About() {
  return (
    <section id="ueber-uns" className="py-24 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800&q=80"
                alt="Deluxe Nails Studio Atmosphäre"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A2420]/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-[#E5D9C8]"
            >
              <p className="font-heading text-3xl font-bold" style={{ color: "#D4A574" }}>4.0★</p>
              <p className="text-xs text-[#2A2420]/60 mt-1">Google Bewertung</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[#D4A574] text-sm tracking-[0.3em] uppercase font-semibold mb-4">
              Willkommen bei
            </p>
            <h2
              className="font-heading text-4xl md:text-5xl mb-6 leading-tight"
              style={{ color: "#2A2420" }}
            >
              Ihr Nagelstudio<br />
              <span style={{ color: "#8B6F47" }}>in Reutlingen</span>
            </h2>

            <div
              className="w-12 h-[3px] mb-6 rounded-full"
              style={{ background: "linear-gradient(90deg, #D4A574, #C99B9B)" }}
            />

            <p className="text-[#2A2420]/75 mb-4 text-base leading-relaxed">
              Im Herzen von Reutlingen erwartet Sie ein Nagelstudio, das warme Gastfreundschaft mit
              professioneller Handwerkskunst verbindet. Unsere gemütliche Atmosphäre — mit warmem
              Holz, Altrosa und Roségold-Akzenten — lädt Sie ein, sich vollkommen zu entspannen.
            </p>
            <p className="text-[#2A2420]/75 mb-8 text-base leading-relaxed">
              Von der klassischen Maniküre über Shellac bis hin zu kunstvollen Nageldesigns —
              wir verwöhnen Sie mit Hingabe und Sorgfalt. Vereinbaren Sie einfach einen Termin
              und erleben Sie den Unterschied.
            </p>

            <ul className="space-y-4 mb-10">
              {features.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                  className="flex items-center gap-3 text-[#2A2420]/80"
                >
                  <span style={{ color: "#D4A574" }}>{f.icon}</span>
                  <span className="text-sm">{f.text}</span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#kontakt"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block px-8 py-4 rounded-full font-semibold tracking-wide text-sm text-white cursor-pointer"
              style={{ background: "linear-gradient(135deg, #8B6F47, #D4A574)" }}
            >
              Termin vereinbaren
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
