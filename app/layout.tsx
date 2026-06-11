import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kemylly Beauty | Cílios e Micropigmentação",
  description:
    "Atendimentos personalizados em extensão de cílios e micropigmentação para mulheres que desejam se sentir mais confiantes, elegantes e prontas para qualquer ocasião.",
  openGraph: {
    title: "Kemylly Beauty",
    description: "Cílios · Micropigmentação · Beleza Feminina",
    siteName: "Kemylly Beauty",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: "'Inter', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
