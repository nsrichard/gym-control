import { getPlanPorId, eliminarPlan } from "@/actions/planes";
import { redirect } from "next/navigation";

export default async function EliminarClientePage({
  params,
}: {
  params: { id: string };
}) {
  const plan = await getPlanPorId(params.id);

  if (!plan) {
    redirect("/admin/planes?message=notfound");
  }

  return (
    <main style={{ maxWidth: "720px", margin: "0 auto" }}>
      <div className="alert alert-warning">
        ¿Estás seguro de que querés eliminar el plan/souvenir{" "}
        <strong>{plan.nombre}</strong>?
      </div>

      <form action={eliminarPlan} method="post" autoComplete="Off">
        <input type="hidden" name="id" value={plan.id} />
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
