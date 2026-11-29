"use client";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
// LAYOUT FINAL - File: src/app/layout.tsx - paste total - INI YANG BIKIN BENDERA JALAN
// Tanpa LanguageProvider di sini, bendera di atas tidak akan berfungsi walau diklik 100x.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body style={{ margin: 0 }}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
