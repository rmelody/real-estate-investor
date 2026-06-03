import type { Metadata } from "next";
import { AuthProvider } from "@/contexts/AuthContext";
import { FavoritesProvider } from "@/contexts/FavoritesContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Propwise",
  description: "Real estate deal analysis and portfolio tracking",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <html lang="en">
          <body className="min-h-screen bg-background antialiased">
            {children}
          </body>
        </html>
      </FavoritesProvider>
    </AuthProvider>
  );
}
