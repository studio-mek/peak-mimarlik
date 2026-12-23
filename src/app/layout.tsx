import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ModalProvider } from "@/context/modal-context";
import { SettingsProvider } from "@/context/settings-context";
import { AboutModal } from "@/components/modals/about-modal";
import { ProjectModal } from "@/components/modals/project-modal";

export const metadata: Metadata = {
  title: "ARCH STUDIO | Mimarlık & Tasarım Stüdyosu",
  description: "Arch Studio; çağdaş mimarlık, iç mekân tasarımı ve kentsel ölçekte yenilikçi mekânsal çözümler üreten mimarlık ve tasarım ofisi.",
  keywords: ["Mimarlık", "İç Mimarlık", "Arch Studio", "Konut Projesi", "Villa Mimarisi", "İstanbul Mimarlık Ofisi"],
  authors: [{ name: "Arch Studio" }],
  openGraph: {
    title: "ARCH STUDIO | Mimarlık & Tasarım Stüdyosu",
    description: "Mekânın doğasını, ışık ve malzemenin yalın dengesiyle yeniden tanımlayan çağdaş mimarlık ve tasarım stüdyosu.",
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
      <body 
        className="font-sans antialiased min-h-screen flex flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <SettingsProvider>
          <ModalProvider>
            <Header />
            <main className="flex-1 pt-24 sm:pt-28">
              {children}
            </main>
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
