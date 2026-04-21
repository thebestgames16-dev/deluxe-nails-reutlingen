"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { X } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

const images = [
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80", alt: "Nail Art Design", h: 280 },
  { src: "https://images.unsplash.com/photo-1604654894757-4e12781d3a87?w=600&q=80", alt: "Gel Nails", h: 360 },
  { src: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80", alt: "Maniküre", h: 300 },
  { src: "https://images.unsplash.com/photo-1604654894759-e65ee8bbbb95?w=600&q=80", alt: "Shellac Nails", h: 260 },
  { src: "https://images.unsplash.com/photo-1632345031435-8727f592d8db?w=600&q=80", alt: "French Manicure", h: 380 },
  { src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&crop=entropy&sig=1", alt: "Nail Design Detail", h: 310 },
  { src: "https://images.unsplash.com/photo-1604655852400-2a3e7da1bce3?w=600&q=80", alt: "Roségold Nails", h: 290 },
  { src: "https://images.unsplash.com/photo-1610992015732-2449b0ef2b40?w=600&q=80", alt: "Pediküre", h: 350 },
];

export default function Gallery() {
  const [selected, setSelected] = useState<(typeof images)[0] | null>(null);

  return (
    <section id="galerie" className="py-24 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A574] text-sm tracking-[0.3em] uppercase font-semibold mb-3">
            Unsere Arbeiten
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2A2420] mb-4">Galerie</h2>
          <div
            className="w-16 h-[3px] mx-auto rounded-full"
            style={{ background: "linear-gradient(90deg, #D4A574, #C99B9B)" }}
          />
        </motion.div>

        {/* Masonry */}
        <div className="masonry">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * i }}
              className="masonry-item relative rounded-xl overflow-hidden cursor-pointer group"
              style={{ height: img.h }}
              onClick={() => setSelected(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-[#2A2420]/0 group-hover:bg-[#2A2420]/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://www.instagram.com/deluxenails_reutlingen/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-[#D4A574] text-[#8B6F47] font-semibold tracking-wide text-sm cursor-pointer hover:bg-[#D4A574] hover:text-white transition-colors duration-300"
          >
            <InstagramIcon size={18} />
            Mehr Arbeiten auf Instagram
          </motion.a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 cursor-pointer"
            onClick={() => setSelected(null)}
          >
            <motion.div
              layoutId={selected.src}
              className="relative max-w-3xl w-full max-h-[80vh] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                width={900}
                height={600}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white cursor-pointer hover:bg-black/70 transition-colors"
                aria-label="Schließen"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
