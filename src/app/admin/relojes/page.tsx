import { AppDataSource } from "@/lib/data-source";
import { Reloj } from "@/entities/Reloj";
import { Paginator } from "@/components/Paginator";

interface PageProps {
  searchParams?: { page?: string; q?: string; message?: string };
}

export default async function RelojesPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page ?? "1");
  const q = searchParams?.q ?? "";
  const message = searchParams?.message ?? "";

  const pageSize = 15;
  const startRow = (page - 1) * pageSize + 1;
  const endRow = page * pageSize;

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Reloj);

  const safeQ = q?.replace(/[';]/g, "").trim();
  const rawRelojes = await repo.query(`
    SELECT * FROM (
      SELECT 
        *,
        ROW_NUMBER() OVER (ORDER BY id DESC) AS row_num
      FROM Reloj
      ${
        safeQ
          ? `WHERE nombre LIKE '%${safeQ}%' 
        OR ip LIKE '%${safeQ}%'`
          : ""
      }
    ) AS paged
    WHERE row_num BETWEEN ${startRow} AND ${endRow}
  `);

  const totalRaw = await repo.query(`
    SELECT COUNT(*) AS total FROM Reloj
    ${
      safeQ
        ? `WHERE nombre LIKE '%${safeQ}%' 
        OR ip LIKE '%${safeQ}%'`
        : ""
    }
  `);

  const total = parseInt(totalRaw[0]?.total || "0", 10);
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <main>
      <h1 className="mb-3">Relojes</h1>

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

      <a href="/admin/relojes/nuevo" className="btn btn-success mb-3">
        ➕ Nuevo Reloj
      </a>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Nombre reloj</th>
            <th>Tipo</th>
            <th>IP</th>
            <th>Puerto</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rawRelojes.map((reloj: any) => (
            <tr key={reloj.id}>
              <td>{reloj.nombre}</td>
              <td>{reloj.tipo}</td>
              <td>{reloj.ip}</td>
              <td>{reloj.puerto}</td>
              <td>{reloj.estado == 1 ? "Activo" : "Inactivo"}</td>
              <td>
                <a
                  href={`/admin/relojes/${reloj.id}`}
                  className="btn btn-sm btn-info me-1"
                >
                  🔍
                </a>
                <a
                  href={`/admin/relojes/editar/${reloj.id}`}
                  className="btn btn-sm btn-warning me-1"
                >
                  ✏️
                </a>
                <a
                  href={`/admin/relojes/eliminar/${reloj.id}`}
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
        baseUrl="/admin/relojes"
      />
    </main>
  );
}
