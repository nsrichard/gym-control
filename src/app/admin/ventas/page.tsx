import { AppDataSource } from "@/lib/data-source";
import { Venta } from "@/entities/Venta";
import { Paginator } from "@/components/Paginator";

interface PageProps {
  searchParams?: { page?: string; q?: string; message?: string };
}

export default async function VentasPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page ?? "1");
  const q = searchParams?.q ?? "";
  const message = searchParams?.message ?? "";

  const pageSize = 15;
  const startRow = (page - 1) * pageSize + 1;
  const endRow = page * pageSize;

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Venta);

  const safeQ = q?.replace(/[';]/g, "").trim();
  const rawVentas = await repo.query(`
    SELECT * FROM (
      SELECT 
        v.*, c.codigo, c.nombres, p.nombre as pplan,
        ROW_NUMBER() OVER (ORDER BY v.id DESC) AS row_num
      FROM Venta v
      INNER JOIN Cliente c ON c.id=v.id_cliente
      INNER JOIN Paquete p ON p.id=v.id_paquete
      ${
        safeQ
          ? `WHERE c.nombres LIKE '%${safeQ}%' 
          OR c.codigo LIKE '%${safeQ}%'
          OR p.nombre LIKE '%${safeQ}%'`
          : ""
      }
    ) AS paged
    WHERE row_num BETWEEN ${startRow} AND ${endRow}
    ORDER BY id DESC
  `);

  const totalRaw = await repo.query(`
    SELECT COUNT(v.id) AS total FROM Venta v
      INNER JOIN Cliente c ON c.id=v.id_cliente
      INNER JOIN Paquete p ON p.id=v.id_paquete
    ${
      safeQ
        ? `WHERE c.nombres LIKE '%${safeQ}%' 
          OR c.codigo LIKE '%${safeQ}%'
          OR p.nombre LIKE '%${safeQ}%'`
        : ""
    }
  `);

  const total = parseInt(totalRaw[0]?.total || "0", 10);
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <main>
      <h1 className="mb-3">Ventas</h1>

      {message === "success" && (
        <div className="alert alert-success" role="alert">
          Guardado correctamente.
        </div>
      )}
      {message === "deleted" && (
        <div className="alert alert-success" role="alert">
          Anulado correctamente.
        </div>
      )}
      {message === "not-deleted" && (
        <div className="alert alert-danger" role="alert">
          No se pudo anular.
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

      <a href="/admin/ventas/nuevo" className="btn btn-success mb-3">
        ➕ Nueva Venta
      </a>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Fecha</th>
            <th>Cliente</th>
            <th>Plan</th>
            <th>Desde</th>
            <th>Hasta</th>
            <th>Horario</th>
            <th>Precio</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rawVentas.map((venta: any) => (
            <tr key={venta.id}>
              <td>{venta.fecha.toLocaleDateString()}</td>
              <td>{venta.nombres}</td>
              <td>{venta.pplan}</td>
              <td>{venta.fecha_desde.toLocaleDateString()}</td>
              <td>{venta.fecha_hasta.toLocaleDateString()}</td>
              <td>
                {venta.hora_inicio
                  ? venta.hora_inicio.toLocaleTimeString(navigator.language, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
                -
                {venta.hora_fin
                  ? venta.hora_fin.toLocaleTimeString(navigator.language, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </td>
              <td>{venta.total_venta}</td>
              <td>{venta.anulado == 1 ? "Anulado" : ""}</td>
              <td>
                <a
                  href={`/admin/ventas/${venta.id}`}
                  className="btn btn-sm btn-info me-1"
                >
                  🖨️
                </a>
                <a
                  href={`/admin/ventas/anular/${venta.id}`}
                  className="btn btn-sm btn-danger"
                >
                  🚫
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
        baseUrl="/admin/ventas"
      />
    </main>
  );
}
