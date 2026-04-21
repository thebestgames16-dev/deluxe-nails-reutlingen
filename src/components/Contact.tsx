"use client";
import { motion } from "motion/react";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const WA_URL =
  "https://wa.me/4971211394645?text=Hallo,%20ich%20m%C3%B6chte%20einen%20Termin%20bei%20Deluxe%20Nails%20vereinbaren";

const hours = [
  { day: "Montag", time: "09:00 – 19:00" },
  { day: "Dienstag", time: "09:00 – 19:00" },
  { day: "Mittwoch", time: "Geschlossen", closed: true },
  { day: "Donnerstag", time: "09:00 – 19:00" },
  { day: "Freitag", time: "09:00 – 19:00" },
  { day: "Samstag", time: "09:00 – 18:00" },
  { day: "Sonntag", time: "Geschlossen", closed: true },
];

export default function Contact() {
  const today = new Date().getDay(); // 0=Sun, 1=Mon...

  const dayIndexMap: Record<number, number> = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 };
  const todayRow = dayIndexMap[today];

  return (
    <section id="kontakt" className="py-24 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[#D4A574] text-sm tracking-[0.3em] uppercase font-semibold mb-3">
            Wir freuen uns auf Sie
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2A2420] mb-4">
            Kontakt & Standort
          </h2>
          <div
            className="w-16 h-[3px] mx-auto rounded-full"
            style={{ background: "linear-gradient(90deg, #D4A574, #C99B9B)" }}
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden shadow-lg border border-[#E5D9C8]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2638.8!2d9.2135!3d48.4926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4799fc4b16e6e3b7%3A0x5a2e8e8e8e8e8e8e!2sKanzleistra%C3%9Fe%2014%2C%2072764%20Reutlingen!5e0!3m2!1sde!2sde!4v1700000000000!5m2!1sde!2sde"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Deluxe Nails Reutlingen Karte"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between gap-8"
          >
            {/* Address & Phone */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 shrink-0" style={{ color: "#D4A574" }} />
                <div>
                  <p className="font-semibold text-[#2A2420]">Adresse</p>
                  <p className="text-[#2A2420]/70 text-sm mt-0.5">
                    Kanzleistraße 14, 72764 Reutlingen
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={20} className="mt-1 shrink-0" style={{ color: "#D4A574" }} />
                <div>
                  <p className="font-semibold text-[#2A2420]">Telefon</p>
                  <a
                    href="tel:+4971211394645"
                    className="text-[#8B6F47] text-sm mt-0.5 hover:text-[#D4A574] transition-colors cursor-pointer"
                  >
                    07121 1394645
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock size={18} style={{ color: "#D4A574" }} />
                <p className="font-semibold text-[#2A2420]">Öffnungszeiten</p>
              </div>
              <div className="rounded-xl border border-[#E5D9C8] overflow-hidden">
                {hours.map((h, i) => (
                  <div
                    key={h.day}
                    className={`flex justify-between items-center px-4 py-3 text-sm ${
                      i !== hours.length - 1 ? "border-b border-[#E5D9C8]" : ""
                    } ${
                      i === todayRow
                        ? "bg-[#D4A574]/10 font-semibold"
                        : "bg-white"
                    }`}
                  >
                    <span className={i === todayRow ? "text-[#8B6F47]" : "text-[#2A2420]"}>
                      {h.day}
                      {i === todayRow && (
                        <span className="ml-2 text-xs text-[#D4A574]">(heute)</span>
                      )}
                    </span>
                    <span className={h.closed ? "text-[#2A2420]/40" : "text-[#2A2420]/80"}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <motion.a
                href="tel:+4971211394645"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl font-semibold text-sm text-white cursor-pointer text-center"
                style={{ background: "linear-gradient(135deg, #8B6F47, #D4A574)" }}
              >
                <Phone size={16} />
                Anrufen
              </motion.a>

              <motion.a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl font-semibold text-sm text-white cursor-pointer text-center"
                style={{ background: "linear-gradient(135deg, #128C7E, #25D366)" }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </motion.a>

              <motion.a
                href="https://maps.google.com/?q=Kanzleistra%C3%9Fe+14+72764+Reutlingen"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl font-semibold text-sm cursor-pointer text-center border-2 border-[#D4A574] text-[#8B6F47] hover:bg-[#D4A574] hover:text-white transition-colors duration-300"
              >
                <Navigation size={16} />
                Route planen
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
