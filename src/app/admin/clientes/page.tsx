import { AppDataSource } from "@/lib/data-source";
import { Cliente } from "@/entities/Cliente";
import { Paginator } from "@/components/Paginator";

interface PageProps {
  searchParams?: { page?: string; q?: string; message?: string };
}

export default async function ClientesPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page ?? "1");
  const q = searchParams?.q ?? "";
  const message = searchParams?.message ?? "";

  const pageSize = 15;
  const startRow = (page - 1) * pageSize + 1;
  const endRow = page * pageSize;

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Cliente);

  const safeQ = q?.replace(/[';]/g, "").trim();
  const rawClientes = await repo.query(`
    SELECT * FROM (
      SELECT 
        *,
        ROW_NUMBER() OVER (ORDER BY id DESC) AS row_num
      FROM Cliente
      ${
        safeQ
          ? `WHERE nombres LIKE '%${safeQ}%' 
        OR apellidos LIKE '%${safeQ}%' 
        OR codigo LIKE '%${safeQ}%' 
        OR ci LIKE '%${safeQ}%' 
        OR telefono LIKE '%${safeQ}%'`
          : ""
      }
    ) AS paged
    WHERE row_num BETWEEN ${startRow} AND ${endRow}
  `);

  const totalRaw = await repo.query(`
    SELECT COUNT(*) AS total FROM Cliente
    ${
      safeQ
        ? `WHERE nombres LIKE '%${safeQ}%' 
        OR apellidos LIKE '%${safeQ}%' 
        OR codigo LIKE '%${safeQ}%' 
        OR ci LIKE '%${safeQ}%' 
        OR telefono LIKE '%${safeQ}%'`
        : ""
    }
  `);

  const total = parseInt(totalRaw[0]?.total || "0", 10);
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <main>
      <h1 className="mb-3">Clientes</h1>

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

      <a href="/admin/clientes/nuevo" className="btn btn-success mb-3">
        ➕ Nuevo Cliente
      </a>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Código</th>
            <th>Nombres</th>
            <th>CI/NIT</th>
            <th>Teléfono</th>
            <th>Email</th>
            <th>Tipo</th>
            <th>Plan</th>
            <th>Vencimiento</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rawClientes.map((cliente: any) => (
            <tr key={cliente.id}>
              <td>{cliente.codigo}</td>
              <td>
                {cliente.nombres} {cliente.apellidos}
              </td>
              <td>{cliente.ci}</td>
              <td>{cliente.telefono}</td>
              <td>{cliente.email}</td>
              <td>{cliente.tipo}</td>
              <td></td>
              <td></td>
              <td>
                <a
                  href={`/admin/clientes/${cliente.id}`}
                  className="btn btn-sm btn-info me-1"
                >
                  🔍
                </a>
                <a
                  href={`/admin/clientes/editar/${cliente.id}`}
                  className="btn btn-sm btn-warning me-1"
                >
                  ✏️
                </a>
                <a
                  href={`/admin/clientes/eliminar/${cliente.id}`}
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
        baseUrl="/admin/clientes"
      />
    </main>
  );
}
