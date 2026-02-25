import { cookies } from "next/headers";
import Script from "next/script";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = cookies().get("auth_user");
  const nombre = auth ? JSON.parse(auth.value).nombre : "Usuario";

  return (
    <html lang="es">
      <body>
        <Header nombre={nombre} />
        <div className="d-flex">
          <Sidebar />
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
