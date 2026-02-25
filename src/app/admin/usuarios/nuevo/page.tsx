import { UsuarioForm } from "@/app/admin/usuarios/UsuarioForm";
import { crearUsuario } from "@/actions/usuarios-actions";
import { SubmitButton } from "@/components/SubmitButton";

export default async function NuevoUsuarioPage() {
  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Nuevo Usuario</h1>
      <form action={crearUsuario} className="row g-3" autoComplete="off">
        <UsuarioForm initialData={{ tipo: "Operador" }} />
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
