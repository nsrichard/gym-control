import { getClientePorId, eliminarCliente } from "@/actions/clientes";
import { redirect } from "next/navigation";

export default async function EliminarClientePage({
  params,
}: {
  params: { id: string };
}) {
  const cliente = await getClientePorId(params.id);

  if (!cliente) {
    redirect("/admin/clientes?message=notfound");
  }

  return (
    <main style={{ maxWidth: "720px", margin: "0 auto" }}>
      <div className="alert alert-warning">
        ¿Estás seguro de que querés eliminar al cliente{" "}
        <strong>
          {cliente.nombres} {cliente.apellidos}
        </strong>
        ?
      </div>

      <form action={eliminarCliente} method="post" autoComplete="Off">
        <input type="hidden" name="id" value={cliente.id} />
        <button type="submit" className="btn btn-danger me-2">
          Sí, eliminar
        </button>
        <a href="/admin/clientes" className="btn btn-secondary">
          Cancelar
        </a>
      </form>
    </main>
  );
}
