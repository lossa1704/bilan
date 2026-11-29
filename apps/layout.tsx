import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bilan : le bilan mensuel envoyé sans y penser",
  description:
    "Vos clients veulent savoir ce qu'ils ont eu pour leur argent. Bilan leur envoie un rapport clair, à vos couleurs, le 1er de chaque mois.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
