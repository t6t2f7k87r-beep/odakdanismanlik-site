 import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://odakdanismanlik.org"),
  title: {
    default: "Odak Danışmanlık | Rusya'da Eğitim Danışmanlığı",
    template: "%s | Odak Danışmanlık",
  },
  description:
    "Rusya'da üniversite eğitimi almak isteyen öğrenciler için profesyonel danışmanlık hizmeti. Üniversite seçimi, başvuru, vize, konaklama ve daha fazlası.",
  keywords: [
    "Rusya üniversiteleri",
    "Rusya'da eğitim",
    "Rusya danışmanlık",
    "Yurt dışı eğitim",
    "Odak Danışmanlık",
    "Rusya tıp",
    "Rusya mühendislik"
  ],
  authors: [{ name: "Odak Danışmanlık" }],
  creator: "Odak Danışmanlık",
  publisher: "Odak Danışmanlık",
  openGraph: {
    title: "Odak Danışmanlık",
    description:
      "Rusya'da üniversite eğitimi için profesyonel danışmanlık.",
    url: "https://odakdanismanlik.org",
    siteName: "Odak Danışmanlık",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
