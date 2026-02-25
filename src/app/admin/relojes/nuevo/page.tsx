import { RelojForm } from "@/app/admin/relojes/RelojForm";
import { crearReloj } from "@/actions/relojes-actions";
import { SubmitButton } from "@/components/SubmitButton";

export default async function NuevoPlanPage() {
  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Nuevo Plan</h1>
      <form action={crearReloj} className="row g-3" autoComplete="off">
        <RelojForm initialData={{ puerto: "1433" }} />
        <div className="col-12 mt-3">
          <SubmitButton />
          <a href="/admin/planes" className="btn btn-secondary ms-2">
            Cancelar
          </a>
        </div>
      </form>
    </main>
  );
}
