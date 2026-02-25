import { AppDataSource } from "@/lib/data-source";
import { Usuario } from "@/entities/Usuario";
import { Paginator } from "@/components/Paginator";

interface PageProps {
  searchParams?: { page?: string; q?: string; message?: string };
}

export default async function UsuariosPage({ searchParams }: PageProps) {
  const page = parseInt(searchParams?.page ?? "1");
  const q = searchParams?.q ?? "";
  const message = searchParams?.message ?? "";

  const pageSize = 15;
  const startRow = (page - 1) * pageSize + 1;
  const endRow = page * pageSize;

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Usuario);

  const safeQ = q?.replace(/[';]/g, "").trim();
  const rawUsuarios = await repo.query(`
    SELECT * FROM (
      SELECT 
        *,
        ROW_NUMBER() OVER (ORDER BY id DESC) AS row_num
      FROM Usuario
      ${
        safeQ
          ? `WHERE nombres LIKE '%${safeQ}%' 
        OR usuario LIKE '%${safeQ}%'`
          : ""
      }
    ) AS paged
    WHERE row_num BETWEEN ${startRow} AND ${endRow}
  `);

  const totalRaw = await repo.query(`
    SELECT COUNT(*) AS total FROM Usuario
    ${
      safeQ
        ? `WHERE nombres LIKE '%${safeQ}%' 
        OR usuario LIKE '%${safeQ}%'`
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

      <a href="/admin/usuarios/nuevo" className="btn btn-success mb-3">
        ➕ Nuevo Usuario
      </a>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Nombres</th>
            <th>Usuario</th>
            <th>Perfil</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rawUsuarios.map((usuario: any) => (
            <tr key={usuario.id}>
              <td>{usuario.nombres}</td>
              <td>{usuario.usuario}</td>
              <td>{usuario.tipo}</td>
              <td>{usuario.estado == 1 ? "Activo" : "Inactivo"}</td>
              <td>
                <a
                  href={`/admin/usuarios/${usuario.id}`}
                  className="btn btn-sm btn-info me-1"
                >
                  🔍
                </a>
                <a
                  href={`/admin/usuarios/editar/${usuario.id}`}
                  className="btn btn-sm btn-warning me-1"
                >
                  ✏️
                </a>
                <a
                  href={`/admin/usuarios/eliminar/${usuario.id}`}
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
        baseUrl="/admin/usuarios"
      />
    </main>
  );
}
