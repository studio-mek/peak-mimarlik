import type { Metadata } from "next";
import {
  Space_Grotesk,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ModalProvider } from "@/context/modal-context";
import { SettingsProvider } from "@/context/settings-context";
import { AboutModal } from "@/components/modals/about-modal";
import { ProjectModal } from "@/components/modals/project-modal";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PEAK MİMARLIK | Mimarlık & Tasarım Stüdyosu",
  description:
    "Peak Mimarlık; çağdaş mimarlık, iç mekân tasarımı ve kentsel ölçekte yenilikçi mekânsal çözümler üreten mimarlık ve tasarım ofisi.",
  keywords: [
    "Mimarlık",
    "İç Mimarlık",
    "Peak Mimarlık",
    "Konut Projesi",
    "Villa Mimarisi",
    "İstanbul Mimarlık Ofisi",
  ],
  authors: [{ name: "Peak Mimarlık" }],
  openGraph: {
    title: "PEAK MİMARLIK | Mimarlık & Tasarım Stüdyosu",
    description:
      "Mekânın doğasını, ışık ve malzemenin yalın dengesiyle yeniden tanımlayan çağdaş mimarlık ve tasarım stüdyosu.",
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
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} ${playfairDisplay.variable}`}
    >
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
