import { ClienteForm } from "@/app/admin/clientes/ClienteForm";
import { AppDataSource } from "@/lib/data-source";
import { Cliente } from "@/entities/Cliente";
import { ClienteFoto } from "@/entities/ClienteFoto";

export default async function VerClientePage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const clienteRaw = await AppDataSource.getRepository(Cliente).query(
    `SELECT TOP 1 * FROM Cliente WHERE id = ${id}`
  );
  const cliente = clienteRaw[0];
  if (!cliente) throw new Error("Cliente no encontrado");

  const fotoRaw = await AppDataSource.getRepository(ClienteFoto).query(
    `SELECT TOP 1 * FROM ClienteFoto WHERE id_cliente = ${id}`
  );
  const fotoBase64 = fotoRaw[0]?.foto
    ? `data:image/png;base64,${Buffer.from(fotoRaw[0].foto).toString("base64")}`
    : undefined;

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Datos del Cliente</h1>
      <form className="row g-3">
        <ClienteForm
          initialData={{
            tipo: cliente.tipo,
            codigo: cliente.codigo,
            nombres: cliente.nombres,
            apellidos: cliente.apellidos,
            ci: cliente.ci ?? "",
            direccion: cliente.direccion ?? "",
            telefono: cliente.telefono ?? "",
            email: cliente.email ?? "",
            otros: cliente.otros ?? "",
            fechanacimiento: cliente.fechanacimiento
              ? new Date(cliente.fechanacimiento).toISOString().split("T")[0]
              : "",
          }}
          foto={fotoBase64}
          readOnly
        />
        <div className="col-12 mt-3">
          <a href="/admin/clientes" className="btn btn-secondary">
            Volver
          </a>
        </div>
      </form>
    </main>
  );
}
