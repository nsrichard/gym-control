"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Script from "next/script";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return <>{children}</>; // No aplicamos layout en admin
  }

  return (
    <html lang="es">
      <body>
        <Header />
        <div className="d-flex">
          <main className="flex-grow-1 p-4">{children}</main>
        </div>
        <Footer />
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
