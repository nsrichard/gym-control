// app/login/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login - Gym Manager",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div
        className="p-4 rounded shadow bg-white"
        style={{ minWidth: 300, maxWidth: 400, width: "100%" }}
      >
        {children}
      </div>
    </div>
  );
}
