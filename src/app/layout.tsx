import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ModalProvider } from "@/context/modal-context";
import { SettingsProvider } from "@/context/settings-context";
import { AboutModal } from "@/components/modals/about-modal";
import { ProjectModal } from "@/components/modals/project-modal";

export const metadata: Metadata = {
  title: "PEAK MİMARLIK | İstanbul Mimarlık & İç Mimarlık Ofisi",
  description:
    "Peak Mimarlık; İstanbul merkezli bağımsız mimarlık ve iç mimarlık ofisi. Konut, çalışma alanları ve yapı yenileme projeleri.",
  keywords: [
    "Mimarlık",
    "İç Mimarlık",
    "Peak Mimarlık",
    "Konut Projesi",
    "Yapı Yenileme",
    "İstanbul Mimarlık Ofisi",
  ],
  authors: [{ name: "Peak Mimarlık" }],
  openGraph: {
    title: "PEAK MİMARLIK | İstanbul Mimarlık & İç Mimarlık Ofisi",
    description:
      "Sade, kullanışlı ve bulunduğu yere yakışan yapılar tasarlayan bağımsız mimarlık ofisi.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body
        className="font-sans antialiased min-h-screen flex flex-col bg-peak-paper text-peak-blue"
        suppressHydrationWarning
      >
        <SettingsProvider>
          <ModalProvider>
            <Header />
            <main className="flex-1 pt-24 sm:pt-28">{children}</main>
            <Footer />

            {/* Global Accessible Pop-up Modals */}
            <AboutModal />
            <ProjectModal />
          </ModalProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
