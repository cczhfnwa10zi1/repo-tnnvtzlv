import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Test Doc — разработка программного обеспечения",
    template: "%s — Test Doc",
  },
  description:
    "Test Doc — команда, которая создаёт веб-приложения, мобильные продукты и облачные сервисы для бизнеса.",
  keywords: ["разработка ПО", "веб-разработка", "backend", "React", "Next.js"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
