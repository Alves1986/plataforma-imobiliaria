import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://imobysystem.vercel.app"),
  title: "Áurea | Operação imobiliária inteligente (demonstração)",
  description:
    "Demonstração do dashboard operacional para captação, locação e gestão imobiliária. Dados fictícios, sem backend conectado.",
  openGraph: {
    title: "Áurea | Operação imobiliária inteligente (demonstração)",
    description:
      "Demonstração do dashboard operacional para captação, locação e gestão imobiliária. Dados fictícios, sem backend conectado.",
    url: "/",
    siteName: "Áurea",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Áurea | Operação imobiliária inteligente (demonstração)",
    description:
      "Demonstração do dashboard operacional para captação, locação e gestão imobiliária. Dados fictícios, sem backend conectado.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
