import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deluxe Nails Reutlingen | Nagelstudio Kanzleistraße",
  description:
    "Ihr Premium-Nagelstudio in Reutlingen. Maniküre, Pediküre, Gel-Nägel, Shellac und Nageldesign in gemütlicher Atmosphäre. Kanzleistraße 14, 72764 Reutlingen. Tel: 07121 1394645",
  keywords:
    "Nagelstudio Reutlingen, Maniküre Reutlingen, Pediküre, Gel-Nägel, Shellac, Nageldesign, Deluxe Nails",
  openGraph: {
    title: "Deluxe Nails Reutlingen | Ihr Premium Nagelstudio",
    description:
      "Maniküre, Pediküre, Shellac & Nageldesign in Reutlingen. Warme Atmosphäre, professionelle Behandlungen.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${playfair.variable} ${lato.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NailSalon",
              name: "Deluxe Nails Reutlingen",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Kanzleistraße 14",
                addressLocality: "Reutlingen",
                postalCode: "72764",
                addressCountry: "DE",
              },
              telephone: "+4971211394645",
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "19:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday"],
                  opens: "09:00",
                  closes: "18:00",
                },
              ],
              priceRange: "€€",
              currenciesAccepted: "EUR",
            }),
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
