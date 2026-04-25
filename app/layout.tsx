import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Destapaciones Tesei | Servicio de Plomería 24/7 Argentina",
  description:
    "Destapaciones urgentes 24/7 en Argentina. Servicio profesional de plomería. LLámanos al WhatsApp. Somos servicio calificado con garantía 100%.",
  keywords: [
    "destapaciones",
    "plomería",
    "urgencias",
    "cañerías",
    "desobstrucción",
    "Buenos Aires",
    "Argentina",
  ],
  openGraph: {
    title: "Destapaciones Tesei | Servicio de Plomería 24/7",
    description:
      "Destapaciones urgentes 24/7. Servicio profesional garantizado en toda Argentina.",
    type: "website",
    locale: "es_AR",
    siteName: "Destapaciones Tesei",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        {children}
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}