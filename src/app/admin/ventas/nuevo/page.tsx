import { cookies } from "next/headers";
import { nuevaVenta, getPaquetes } from "@/actions/ventas-actions";
import { SubmitButton } from "@/components/SubmitButton";
import { ClienteAutocomplete } from "@/components/ClienteAutocomplete";
import { DetallePlanVenta } from "@/components/DetallePlanVenta";

export default async function NuevoVentaPage() {
  const planes = await getPaquetes();

  const auth = cookies().get("auth_user");
  const id_usuario = auth ? JSON.parse(auth.value).id : null;

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Nuevo Venta</h1>

      <form action={nuevaVenta} className="row g-3" autoComplete="off">
        <input type="hidden" name="id_usuario" value={id_usuario} />
        <div className="col-md-6 position-relative">
          <label className="form-label">Seleccionar cliente</label>
          <ClienteAutocomplete />
        </div>

        <DetallePlanVenta planes={planes} />

        <div className="col-12 mt-3">
          <SubmitButton />
          <a href="/admin/usuarios" className="btn btn-secondary ms-2">
            Cancelar
          </a>
        </div>
      </form>
    </main>
  );
}
