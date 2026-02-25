import { format } from "date-fns";
import { AppDataSource } from "@/lib/data-source";
import { Marcaciones } from "@/entities/Marcaciones";
import { Paginator } from "@/components/Paginator";

interface PageProps {
  searchParams?: { page?: string; q?: string; message?: string };
}

export default async function AccesosPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page ?? "1");
  const q = searchParams?.q ?? "";
  const message = searchParams?.message ?? "";

  const pageSize = 15;
  const startRow = (page - 1) * pageSize + 1;
  const endRow = page * pageSize;

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Marcaciones);

  const safeQ = q?.replace(/[';]/g, "").trim();
  const rawAccesos = await repo.query(`
    SELECT * FROM (
      SELECT 
        m.*, c.codigo, c.nombres,
        ROW_NUMBER() OVER (ORDER BY m.id DESC) AS row_num
      FROM Marcaciones m 
      INNER JOIN Cliente c ON c.id=m.id_cliente
      ${
        safeQ
          ? `WHERE c.codigo LIKE '%${safeQ}%' 
        OR c.nombres LIKE '%${safeQ}%'`
          : ""
      }
    ) AS paged
    WHERE row_num BETWEEN ${startRow} AND ${endRow}
    ORDER BY id DESC
  `);

  const totalRaw = await repo.query(`
    SELECT COUNT(m.id) AS total FROM Marcaciones m
      INNER JOIN Cliente c ON c.id=m.id_cliente
    ${
      safeQ
        ? `WHERE c.codigo LIKE '%${safeQ}%' 
        OR c.nombres LIKE '%${safeQ}%'`
        : ""
    }
  `);

  const total = parseInt(totalRaw[0]?.total || "0", 10);
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <main>
      <h1 className="mb-3">Accesos</h1>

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

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Código</th>
            <th>Nombres</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Estado</th>
            <th>Dispositivo</th>
          </tr>
        </thead>
        <tbody>
          {rawAccesos.map((acceso: any) => (
            <tr key={acceso.id}>
              <td>{acceso.codigo}</td>
              <td>{acceso.nombres}</td>
              <td>{format(acceso.fecha, "dd/MM/yyyy")}</td>
              <td>{format(acceso.fecha, "HH:mm")}</td>
              <td>{acceso.dispositivo}</td>
              <td>{acceso.permitido == 1 ? "Permitido" : "Denegado"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Paginator
        currentPage={page}
        totalPages={totalPages}
        query={q}
        baseUrl="/admin/accesos"
      />
    </main>
  );
}
