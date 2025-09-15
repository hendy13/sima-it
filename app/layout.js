import { NextAuthProvider } from './providers';
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "SIMA-IT",
  description: "Sistem Manajemen Aset & Inventaris IT",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NextAuthProvider> {/* Bungkus dengan provider */}
          <div className="max-w-5xl mx-auto p-4">
            <Navbar /> {/* Navbar akan kita update */}
            <div className="mt-8">{children}</div>
          </div>
        </NextAuthProvider>
      </body>
    </html>
  );
}