import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://radheydigital.com"),
  title: {
    default: "Radhey Digital — Local Business Growth & Google Maps Solutions",
    template: "%s | Radhey Digital",
  },
  description:
    "Radhey Digital helps Indian local businesses, shops, clinics, and entrepreneurs grow on Google Maps, build fast business websites, and automate customer inquiries with WhatsApp AI.",
  keywords: [
    "Google Business Profile setup",
    "Google Maps par shop kaise dale",
    "Local SEO India",
    "Radhey Digital",
    "Business website development",
    "WhatsApp automation for local businesses",
    "Google Maps ranking",
    "Awanish Kumar Radhey Digital",
  ],
  authors: [{ name: "Awanish Kumar", url: "https://jordan9.netlify.app/" }],
  creator: "Awanish Kumar",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: "en_IN",
    url: "https://radheydigital.com",
    title: "Radhey Digital — Local Business Growth & Google Maps Solutions",
    description:
      "Grow your local shop, clinic, or business online with Google Business Profile optimization, fast websites, and WhatsApp automation.",
    siteName: "Radhey Digital",
    images: [
      {
        url: "/brand/social-avatar.png",
        width: 1200,
        height: 630,
        alt: "Radhey Digital — Local Business Growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Radhey Digital — Local Business Growth & Digital Solutions",
    description:
      "Helping local shop owners and businesses thrive on Google Maps, websites, and WhatsApp automation.",
    images: ["/brand/social-avatar.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/brand/logo-symbol.svg",
    shortcut: "/favicon.png",
    apple: "/brand/social-avatar.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="hi"
      className={`${inter.variable} ${notoDevanagari.variable} light scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('radhey_theme');
                  if (t === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  }
                } catch(e) {
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
        {/* Structured Data: LocalBusiness & Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Radhey Digital",
              description:
                "Professional digital agency providing Google Business Profile setup, Local SEO, custom websites, and WhatsApp automation for local businesses across India.",
              url: "https://radheydigital.com",
              telephone: "+919415848436",
              founder: {
                "@type": "Person",
                name: "Awanish Kumar",
                jobTitle: "Software Developer & Automation Engineer",
                url: "https://jordan9.netlify.app/",
                telephone: "+919415848436",
                sameAs: [
                  "https://jordan9.netlify.app/",
                  "https://wa.me/919415848436",
                ],
              },
              areaServed: {
                "@type": "Country",
                name: "India",
              },
              priceRange: "Contact for Consultation",
              openingHours: "Mo-Sa 09:00-21:00",
              sameAs: [
                "https://wa.me/919415848436",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-obsidian text-text-primary font-sans antialiased selection:bg-emerald/20 selection:text-mint">
        <ThemeProvider>
          <LanguageProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingContact />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
