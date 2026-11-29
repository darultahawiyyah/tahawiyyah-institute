import type { Metadata } from "next";
import { Inter, Lora, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600"],
});

const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Tahawiyyah Institute",
    default: "Tahawiyyah Institute - Islamic Studies Program",
  },
  description:
    "A 2-year Islamic studies program covering Fiqh, Aqidah, Tafsir, Tajwid, and Arabic. Study with qualified scholars in a structured curriculum.",
  openGraph: {
    title: "Tahawiyyah Institute - Islamic Studies Program",
    description:
      "A 2-year Islamic studies program covering Fiqh, Aqidah, Tafsir, Tajwid, and Arabic.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} ${naskh.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
