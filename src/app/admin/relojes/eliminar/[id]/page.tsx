import { getRelojPorId, eliminarReloj } from "@/actions/relojes";
import { redirect } from "next/navigation";

export default async function EliminarRelojPage({
  params,
}: {
  params: { id: string };
}) {
  const reloj = await getRelojPorId(params.id);

  if (!reloj) {
    redirect("/admin/relojes?message=notfound");
  }

  return (
    <main style={{ maxWidth: "720px", margin: "0 auto" }}>
      <div className="alert alert-warning">
        ¿Estás seguro de que querés eliminar el reloj{" "}
        <strong>{reloj.nombre}</strong>?
      </div>

      <form action={eliminarReloj} method="post" autoComplete="Off">
        <input type="hidden" name="id" value={reloj.id} />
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
