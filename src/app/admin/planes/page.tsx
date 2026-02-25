import { AppDataSource } from "@/lib/data-source";
import { Paquete } from "@/entities/Paquete";
import { Paginator } from "@/components/Paginator";

interface PageProps {
  searchParams?: { page?: string; q?: string; message?: string };
}

export default async function PlanesPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page ?? "1");
  const q = searchParams?.q ?? "";
  const message = searchParams?.message ?? "";

  const pageSize = 15;
  const startRow = (page - 1) * pageSize + 1;
  const endRow = page * pageSize;

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Paquete);

  const safeQ = q?.replace(/[';]/g, "").trim();
  const rawPlanes = await repo.query(`
    SELECT * FROM (
      SELECT 
        *,
        ROW_NUMBER() OVER (ORDER BY id DESC) AS row_num
      FROM Paquete
      ${
        safeQ
          ? `WHERE nombre LIKE '%${safeQ}%' 
        OR precio LIKE '%${safeQ}%'`
          : ""
      }
    ) AS paged
    WHERE row_num BETWEEN ${startRow} AND ${endRow}
  `);

  const totalRaw = await repo.query(`
    SELECT COUNT(*) AS total FROM Paquete
    ${
      safeQ
        ? `WHERE nombre LIKE '%${safeQ}%' 
        OR precio LIKE '%${safeQ}%'`
        : ""
    }
  `);

  const total = parseInt(totalRaw[0]?.total || "0", 10);
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <main>
      <h1 className="mb-3">Planes</h1>

      {message === "success" && (
        <div className="alert alert-success" role="alert">
          Guardado correctamente.
        </div>
      )}
      {message === "deleted" && (
        <div className="alert alert-success" role="alert">
          Eliminado correctamente.
        </div>
      )}
      {message === "not-deleted" && (
        <div className="alert alert-danger" role="alert">
          No se pudo eliminar.
        </div>
      )}

      <form method="get" className="mb-3">
        <input
          type="text"
          name="q"
          className="form-control"
          placeholder="Buscar"
          defaultValue={q}
        />
      </form>

      <a href="/admin/planes/nuevo" className="btn btn-success mb-3">
        ➕ Nuevo Plan
      </a>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Días</th>
            <th>Tipo</th>
            <th>Hora inicio</th>
            <th>Hora fin</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rawPlanes.map((plan: any) => (
            <tr key={plan.id}>
              <td>{plan.nombre}</td>
              <td>{plan.precio}</td>
              <td>{plan.dias > 0 ? plan.dias : ""}</td>
              <td>{plan.souvenir == 1 ? "Souvenir" : "Plan"}</td>
              <td>
                {plan.horainicio
                  ? plan.horainicio.toLocaleTimeString(navigator.language, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </td>
              <td>
                {plan.horafin
                  ? plan.horafin.toLocaleTimeString(navigator.language, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </td>
              <td>{plan.estado == 1 ? "Activo" : "Inactivo"}</td>
              <td>
                <a
                  href={`/admin/planes/${plan.id}`}
                  className="btn btn-sm btn-info me-1"
                >
                  🔍
                </a>
                <a
                  href={`/admin/planes/editar/${plan.id}`}
                  className="btn btn-sm btn-warning me-1"
                >
                  ✏️
                </a>
                <a
                  href={`/admin/planes/eliminar/${plan.id}`}
                  className="btn btn-sm btn-danger"
                >
                  🗑️
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Paginator
        currentPage={page}
        totalPages={totalPages}
        query={q}
        baseUrl="/admin/planes"
      />
    </main>
  );
}
