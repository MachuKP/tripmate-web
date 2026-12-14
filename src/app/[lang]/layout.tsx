import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getTranslations } from "@/dictionaries";
import { ChatBoxLoader } from "@/features/chat/ChatBoxLoader";
import { LOCALES } from "@/lib/locales";
import "../globals.css";

const plex = IBM_Plex_Sans_Thai({
  variable: "--font-plex",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600"],
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { dictionary } = await getTranslations();
  return dictionary.meta;
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, dictionary } = await getTranslations();
  return (
    <html lang={locale} className={`${plex.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <Header locale={locale} text={dictionary.header} />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer text={dictionary.footer} />
        <Suspense>
          <ChatBoxLoader locale={locale} dictionary={dictionary} />
        </Suspense>
      </body>
    </html>
  );
}
