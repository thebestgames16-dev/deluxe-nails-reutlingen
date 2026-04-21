"use client";
import { motion } from "motion/react";

const WA_URL = "https://wa.me/4971211394645?text=Hallo,%20ich%20m%C3%B6chte%20einen%20Termin%20anfragen";

type Service = { name: string; desc: string; price: string };
type Group = { title: string; emoji: string; services: Service[] };

const groups: Group[] = [
  {
    title: "Maniküre",
    emoji: "✦",
    services: [
      { name: "Basic Maniküre", desc: "Pflege, Formen & Finish", price: "ab 15 €" },
      { name: "Maniküre inkl. Lack", desc: "Basic + farbiger Nagellack", price: "20 €" },
      { name: "Maniküre inkl. neu Shellac", desc: "Neuauftrag Shellac", price: "33 €" },
      { name: "Maniküre inkl. Auffüllen Shellac", desc: "Nachwachsendes auffüllen", price: "36 €" },
    ],
  },
  {
    title: "Pediküre",
    emoji: "✦",
    services: [
      { name: "Pediküre", desc: "Professionelle Fußpflege", price: "30 €" },
      { name: "Pediküre inkl. Lack", desc: "Fußpflege + Nagellack", price: "38 €" },
      { name: "Pediküre inkl. Shellac", desc: "Fußpflege + Shellac", price: "45 €" },
    ],
  },
  {
    title: "Modellage",
    emoji: "✦",
    services: [
      { name: "Neumodellage / Auffüllen", desc: "Gel- oder Acrylmodellage", price: "33 €" },
      {
        name: "Modellage inkl. French, Glitzer oder Farbe",
        desc: "Mit farblichem Design",
        price: "41 €",
      },
      { name: "Modellage", desc: "Einzelne Nägel", price: "ab 5 €" },
      { name: "Zehenmodellage", desc: "Gel-Modellage für Zehen", price: "45 €" },
      {
        name: "Zehenmodellage inkl. French oder Farbe",
        desc: "Mit Farbgestaltung",
        price: "auf Anfrage",
      },
    ],
  },
  {
    title: "Extras & Design",
    emoji: "✦",
    services: [
      { name: "Design Pro Nagel", desc: "Nail-Art, Muster & Details", price: "ab 3 €" },
      {
        name: "Design Komplett (10 Nägel)",
        desc: "Vollständiges Nageldesign",
        price: "ab 15 €",
      },
      { name: "Strass & Dekore", desc: "Kristalle, Folien, Charms", price: "auf Anfrage" },
      { name: "Ablösen", desc: "Schonende Entfernung", price: "auf Anfrage" },
    ],
  },
];

function ServiceCard({ s, delay }: { s: Service; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl p-5 border border-[#E5D9C8] rose-glow transition-all duration-300 cursor-default"
    >
      <div className="flex justify-between items-start gap-4">
        <div>
          <h4 className="font-semibold text-[#2A2420] text-sm mb-1">{s.name}</h4>
          <p className="text-[#2A2420]/55 text-xs leading-relaxed">{s.desc}</p>
        </div>
        <span
          className="font-heading font-bold text-sm whitespace-nowrap"
          style={{ color: "#D4A574" }}
        >
          {s.price}
        </span>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="leistungen" className="py-24" style={{ background: "#EDE5D8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A574] text-sm tracking-[0.3em] uppercase font-semibold mb-3">
            Unsere Behandlungen
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2A2420] mb-4">
            Leistungen & Preise
          </h2>
          <div
            className="w-16 h-[3px] mx-auto rounded-full"
            style={{ background: "linear-gradient(90deg, #D4A574, #C99B9B)" }}
          />
        </motion.div>

        <div className="space-y-14">
          {groups.map((group, gi) => (
            <div key={group.title}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-6"
              >
                <span style={{ color: "#D4A574" }} className="text-lg">
                  {group.emoji}
                </span>
                <h3 className="font-heading text-2xl font-semibold text-[#5C2E3A]">
                  {group.title}
                </h3>
                <div className="flex-1 h-px" style={{ background: "#E5D9C8" }} />
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
                {group.services.map((s, si) => (
                  <ServiceCard key={s.name} s={s} delay={0.06 * si} />
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex justify-end"
              >
                <motion.a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wide text-white cursor-pointer"
                  style={{ background: "linear-gradient(135deg, #5C2E3A, #C99B9B)" }}
                >
                  {group.title} — Termin anfragen via WhatsApp
                </motion.a>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
