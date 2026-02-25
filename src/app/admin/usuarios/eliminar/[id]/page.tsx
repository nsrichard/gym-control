import { getUsuarioPorId, eliminarUsuario } from "@/actions/usuarios";
import { redirect } from "next/navigation";

export default async function EliminarUsuarioPage({
  params,
}: {
  params: { id: string };
}) {
  const usuario = await getUsuarioPorId(params.id);

  if (!usuario) {
    redirect("/admin/usuarios?message=notfound");
  }

  return (
    <main style={{ maxWidth: "720px", margin: "0 auto" }}>
      <div className="alert alert-warning">
        ¿Estás seguro de que querés eliminar al usuario{" "}
        <strong>{usuario.nombres}</strong>?
      </div>

      <form action={eliminarUsuario} method="post" autoComplete="Off">
        <input type="hidden" name="id" value={usuario.id} />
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
