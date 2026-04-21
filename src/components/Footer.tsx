function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: "#2A2420" }} className="text-white/70 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3
              className="font-heading text-2xl font-bold tracking-widest mb-4"
              style={{ color: "#D4A574" }}
            >
              DELUXE NAILS
            </h3>
            <p className="text-sm leading-relaxed text-white/55">
              Ihr Premium-Nagelstudio im Herzen von Reutlingen. Wärme, Stil und
              professionelle Behandlungen — für Nägel, die begeistern.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/deluxenails_reutlingen/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-[#D4A574] hover:text-[#D4A574] transition-colors cursor-pointer"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/p/Deluxe-Nails-Reutlingen-100089941426893/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-[#D4A574] hover:text-[#D4A574] transition-colors cursor-pointer"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-widest uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                ["Über uns", "#ueber-uns"],
                ["Leistungen & Preise", "#leistungen"],
                ["Galerie", "#galerie"],
                ["Bewertungen", "#bewertungen"],
                ["Kontakt", "#kontakt"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="hover:text-[#D4A574] transition-colors cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-widest uppercase mb-4">
              Kontakt
            </h4>
            <address className="not-italic space-y-2 text-sm">
              <p>Kanzleistraße 14</p>
              <p>72764 Reutlingen</p>
              <a
                href="tel:+4971211394645"
                className="block hover:text-[#D4A574] transition-colors cursor-pointer mt-3"
              >
                07121 1394645
              </a>
              <a
                href="https://wa.me/4971211394645"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#D4A574] transition-colors cursor-pointer"
              >
                WhatsApp
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/35">
          <p>© 2026 Deluxe Nails Reutlingen. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#D4A574] transition-colors cursor-pointer">
              Impressum
            </a>
            <a href="#" className="hover:text-[#D4A574] transition-colors cursor-pointer">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
