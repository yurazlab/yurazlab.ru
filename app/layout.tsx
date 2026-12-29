import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Onest } from "next/font/google";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://yurazlab.ru";
const title = "AI-инструменты для автоматизации бизнеса — Юрий Зуев | Yuraz Lab";
const description =
  "Помогаю сократить ручную работу с клиентами, документами и информацией: от разбора процесса и прототипа до проверки и внедрения. Кейсы и сотрудничество с бизнесом и AI-командами.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  keywords: [
    "руководитель AI-проектов",
    "AI-продукты для бизнеса",
    "автоматизация бизнес-процессов",
    "руководитель AI-продукта",
    "AI-проект",
    "Юрий Зуев",
    "Yuraz Lab",
  ],
  authors: [{ name: "Юрий Зуев", url: siteUrl }],
  creator: "Юрий Зуев",
  publisher: "Yuraz Lab",
  openGraph: {
    title,
    description,
    type: "profile",
    locale: "ru_RU",
    url: siteUrl,
    siteName: "Yuraz Lab",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@yurazlab",
  },
  verification: {
    google: "K2wb3uO-W3DLthTGQQ0QB_pgf15lYwIY5cqatPP6S38",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${onest.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-dark font-inter text-text-base antialiased">
        <JsonLd />
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
