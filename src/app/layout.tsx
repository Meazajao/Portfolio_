import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import { Cormorant_Garamond } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
});



export const metadata: Metadata = {
  title: "Meaza Efrem | Fullstack Developer",
  description:
    "Fullstack Developer student focused on JavaScript. Building user-friendly web experiences with clean structure and meaningful impact.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body
  className={`${cormorant.variable} min-h-screen bg-(--bg) text-(--text)`}
>

        <Header />

        {/* Scroll container */}
        <main className="page-scroll">
          {children}
        </main>
      </body>
    </html>
  );
}
