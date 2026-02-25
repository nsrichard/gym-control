import { ClienteForm } from "@/app/admin/clientes/ClienteForm";
import { actualizarCliente } from "@/actions/clientes";
import { AppDataSource } from "@/lib/data-source";
import { Cliente } from "@/entities/Cliente";
import { ClienteFoto } from "@/entities/ClienteFoto";
import { SubmitButton } from "@/components/SubmitButton";

// Server Action declarada aquí
export async function action(formData: FormData) {
  "use server";

  const clienteId = formData.get("id")?.toString();
  if (!clienteId) throw new Error("ID faltante");
  await actualizarCliente(clienteId, formData);
}

export default async function EditarClientePage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const repo = AppDataSource.getRepository(Cliente);
  const clienteRaw = await repo.query(
    `SELECT TOP 1 * FROM Cliente WHERE id = ${id}`
  );
  const cliente = clienteRaw[0];
  if (!cliente) throw new Error("Cliente no encontrado");

  const fotoRepo = AppDataSource.getRepository(ClienteFoto);
  const fotoRaw = await fotoRepo.query(
    `SELECT TOP 1 * FROM ClienteFoto WHERE id_cliente = ${id}`
  );
  const fotoBase64 = fotoRaw[0]?.foto
    ? `data:image/png;base64,${Buffer.from(fotoRaw[0].foto).toString("base64")}`
    : undefined;

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Editar Cliente</h1>
      <form
        action={action}
        className="row g-3"
        encType="multipart/form-data"
        autoComplete="off"
      >
        <input type="hidden" name="id" value={id.toString()} />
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
        />
        <div className="col-12 mt-3">
          <SubmitButton />
          <a href="/admin/clientes" className="btn btn-secondary ms-2">
            Cancelar
          </a>
        </div>
      </form>
    </main>
  );
}
