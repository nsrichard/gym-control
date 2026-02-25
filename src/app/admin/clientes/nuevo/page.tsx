import { ClienteForm } from "@/app/admin/clientes/ClienteForm";
import { crearCliente } from "@/actions/clientes-actions";
import { getProximoId } from "@/actions/clientes";
import { SubmitButton } from "@/components/SubmitButton";

export default async function NuevoClientePage() {
  const siguienteId = await getProximoId();
  const codigoSugerido = `${siguienteId}`;

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Nuevo Cliente</h1>
      <form
        action={crearCliente}
        className="row g-3"
        encType="multipart/form-data"
        autoComplete="off"
      >
        <ClienteForm
          initialData={{ tipo: "Cliente", codigo: codigoSugerido }}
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
