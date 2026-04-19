import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Ristorante Zenzero Anzio | Cucina di Pesce',
  description: 'Ristorante Zenzero ad Anzio: cucina di pesce fresco, ambiente raffinato e vista mare. Prenota il tuo tavolo e gusta i nostri piatti iconici.',
  openGraph: {
    "title": "Zenzero - Cucina di Pesce ad Anzio",
    "description": "Scopri i sapori del mare da Zenzero. Piatto fresco, servizio curato e atmosfera elegante vista porto.",
    "siteName": "Zenzero"
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
