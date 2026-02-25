"use client";

export default function Header({ nombre }: { nombre?: string }) {
  return (
    <header className="bg-primary text-white py-3 px-4 d-flex justify-content-between align-items-center">
      <h2 className="m-0">Gym Control</h2>
      {nombre && (
        <>
          <div className="dropdown">
            <button
              className="btn btn-outline-light dropdown-toggle"
              type="button"
              id="usuarioDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Bienvenido, {nombre}
            </button>
            <ul
              className="dropdown-menu dropdown-menu-end"
              aria-labelledby="usuarioDropdown"
            >
              <li>
                <form method="GET" action="/auth/logout">
                  <button type="submit" className="dropdown-item">
                    Cerrar sesión
                  </button>
                </form>
              </li>
            </ul>
          </div>
        </>
      )}
    </header>
  );
}
