import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/profile";
import { LanguageProvider } from "@/i18n/LanguageProvider";

export const metadata: Metadata = {
  title: `Portfolio ${profile.firstName} ${profile.lastName} – Big Data & HPC`,
  description: "Portfolio bilingue français / English de Michèle Estelle Kenmeugne Tchounga.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
