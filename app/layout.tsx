import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dinginzihin.vercel.app"),
  title: {
    default: "Dingin Zihin Psikoloji · Klinik Psikolog",
    template: "%s · Dingin Zihin Psikoloji",
  },
  description:
    "Bireysel terapi, çift terapisi, ergen terapisi ve online terapi. Etik, gizli ve kanıta dayalı psikolojik destek. İstanbul Kadıköy.",
  keywords: [
    "psikolog",
    "terapi",
    "klinik psikolog",
    "bireysel terapi",
    "çift terapisi",
    "online terapi",
    "kaygı",
    "depresyon",
    "İstanbul psikolog",
  ],
  openGraph: {
    title: "Dingin Zihin Psikoloji · Klinik Psikolog",
    description:
      "Bireysel terapi, çift terapisi, ergen terapisi ve online terapi. Etik, gizli ve kanıta dayalı psikolojik destek.",
    type: "website",
    locale: "tr_TR",
    siteName: "Dingin Zihin Psikoloji",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dingin Zihin Psikoloji",
    description: "Etik, gizli ve kanıta dayalı psikolojik destek.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={jakarta.variable}>
      <body className="min-h-screen bg-[#faf7f2] text-[#2a2a28] font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:border focus:border-[#2a2a28]"
        >
          İçeriğe geç
        </a>
        <Header />
        <main id="main" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
