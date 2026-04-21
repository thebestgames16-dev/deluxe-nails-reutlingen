"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Sarah M.",
    time: "vor 2 Monaten",
    stars: 5,
    text: "Absolut begeistert! Die Atmosphäre ist so gemütlich und einladend — man fühlt sich sofort wohl. Das Personal ist unglaublich nett und hat meine Nägel perfekt gestylt. Ich komme definitiv wieder!",
  },
  {
    name: "Lena K.",
    time: "vor 3 Monaten",
    stars: 5,
    text: "Seit meinem ersten Besuch fühle ich mich hier gut aufgehoben. Die Shellac-Behandlung hält super lange und sieht toll aus. Sehr sauber und professionell — absolut empfehlenswert!",
  },
  {
    name: "Julia W.",
    time: "vor 1 Monat",
    stars: 5,
    text: "Einfach wunderschön! Ich liebe die warme Dekoration und das freundliche Team. Meine Nägel sehen jedes Mal fantastisch aus. Die Online-Buchung macht alles so unkompliziert.",
  },
  {
    name: "Maria B.",
    time: "vor 4 Monaten",
    stars: 4,
    text: "Sehr gute Arbeit und ein nettes Team. Man kommt pünktlich dran und das Ergebnis überzeugt. Werde auf jeden Fall wiederkommen für meine Pediküre!",
  },
  {
    name: "Anna T.",
    time: "vor 2 Wochen",
    stars: 5,
    text: "Ich war zum ersten Mal hier und bin total begeistert. Das Nageldesign ist kunstvoller als ich erwartet hatte. Die Preise sind fair und das Studio ist sehr gepflegt.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < count ? "#D4A574" : "none"}
          color={i < count ? "#D4A574" : "#D4A574"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 5000);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const go = (dir: number) => {
    setIndex((i) => (i + dir + reviews.length) % reviews.length);
    startTimer();
  };

  return (
    <section id="bewertungen" className="py-24" style={{ background: "#EDE5D8" }}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A574] text-sm tracking-[0.3em] uppercase font-semibold mb-3">
            Was unsere Kunden sagen
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2A2420] mb-4">Bewertungen</h2>

          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="font-heading text-5xl font-bold" style={{ color: "#D4A574" }}>4.0</span>
            <div className="text-left">
              <Stars count={4} />
              <p className="text-xs text-[#2A2420]/55 mt-1">68 Google-Bewertungen</p>
            </div>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-[#E5D9C8] text-center"
            >
              <Stars count={reviews[index].stars} />
              <p className="mt-6 text-[#2A2420]/80 text-base md:text-lg leading-relaxed font-light italic">
                &ldquo;{reviews[index].text}&rdquo;
              </p>
              <div className="mt-6">
                <p className="font-semibold text-[#2A2420]">{reviews[index].name}</p>
                <p className="text-xs text-[#2A2420]/45 mt-1">{reviews[index].time}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full border border-[#E5D9C8] bg-white flex items-center justify-center cursor-pointer hover:border-[#D4A574] hover:text-[#D4A574] transition-colors"
              aria-label="Vorherige Bewertung"
            >
              <ChevronLeft size={18} />
            </button>
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setIndex(i); startTimer(); }}
                className="w-2 h-2 rounded-full transition-all duration-300 cursor-pointer"
                style={{ background: i === index ? "#D4A574" : "#C99B9B55" }}
                aria-label={`Bewertung ${i + 1}`}
              />
            ))}
            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full border border-[#E5D9C8] bg-white flex items-center justify-center cursor-pointer hover:border-[#D4A574] hover:text-[#D4A574] transition-colors"
              aria-label="Nächste Bewertung"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://maps.google.com/?q=Deluxe+Nails+Kanzleistra%C3%9Fe+14+Reutlingen"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#8B6F47] underline underline-offset-4 hover:text-[#D4A574] transition-colors cursor-pointer"
          >
            Alle Bewertungen auf Google Maps ansehen
          </a>
        </motion.div>
      </div>
    </section>
  );
}
