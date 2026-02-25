import { getVentaPorId, anularVenta } from "@/actions/ventas";
import { redirect } from "next/navigation";

export default async function AnularVentaPage({
  params,
}: {
  params: { id: string };
}) {
  const venta = await getVentaPorId(params.id);

  if (!venta) {
    redirect("/admin/usuarios?message=notfound");
  }

  return (
    <main style={{ maxWidth: "720px", margin: "0 auto" }}>
      <div className="alert alert-warning">
        ¿Estás seguro de que quieres anular la venta <strong>{venta.id}</strong>
        ?
      </div>

      <form action={anularVenta} method="post" autoComplete="Off">
        <input type="hidden" name="id" value={venta.id} />
        <button type="submit" className="btn btn-danger me-2">
          Sí, anular
        </button>
        <a href="/admin/ventas" className="btn btn-secondary">
          Cancelar
        </a>
      </form>
    </main>
  );
}
