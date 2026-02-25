"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const items = [
    { label: "Accesos", href: "/admin/accesos", icon: "bi-timer" },
    { label: "Ventas", href: "/admin/ventas", icon: "bi-money" },
    { label: "Clientes", href: "/admin/clientes", icon: "bi-people" },
    { label: "Planes", href: "/admin/planes", icon: "bi-card-checklist" },
    { label: "Relojes", href: "/admin/relojes", icon: "bi-clock" },
    { label: "Usuarios", href: "/admin/usuarios", icon: "bi-person-badge" },
  ];

  const reportes = [
    { label: "Accesos", href: "/admin/reportes/accesos" },
    { label: "Ventas", href: "/admin/reportes/ventas" },
  ];

  return (
    <aside
      className="bg-light border-end p-3"
      style={{ width: "240px", minHeight: "100vh" }}
    >
      <ul className="nav flex-column">
        {items.map(({ label, href, icon }) => {
          const active = pathname === href;
          return (
            <li key={href} className="nav-item">
              <Link
                href={href}
                className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded ${
                  active ? "bg-primary text-white" : "text-dark hover-bg"
                }`}
                style={{
                  transition: "background-color 0.2s, color 0.2s",
                  cursor: "pointer",
                }}
              >
                <i className={`bi ${icon}`}></i>
                <span>{label}</span>
                {active && <span className="ms-auto">➤</span>}
              </Link>
            </li>
          );
        })}

        <li className="nav-item mt-3">
          <div className="text-uppercase text-muted px-3 small mb-1">
            Reportes
          </div>
          <ul className="nav flex-column ms-3">
            {reportes.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href} className="nav-item">
                  <Link
                    href={href}
                    className={`nav-link px-3 py-2 rounded ${
                      active ? "bg-primary text-white" : "text-dark hover-bg"
                    }`}
                    style={{
                      fontSize: "0.95rem",
                      transition: "background-color 0.2s, color 0.2s",
                      cursor: "pointer",
                    }}
                  >
                    {label}
                    {active && <span className="ms-auto">➤</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </li>
      </ul>

      <style jsx>{`
        .hover-bg:hover {
          background-color: #e9ecef;
          color: #000;
        }
      `}</style>
    </aside>
  );
}
