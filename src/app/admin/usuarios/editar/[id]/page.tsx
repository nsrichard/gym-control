import { UsuarioForm } from "@/app/admin/usuarios/UsuarioForm";
import { actualizarUsuario } from "@/actions/usuarios";
import { AppDataSource } from "@/lib/data-source";
import { Usuario } from "@/entities/Usuario";
import { SubmitButton } from "@/components/SubmitButton";

// Server Action declarada aquí
export async function action(formData: FormData) {
  "use server";

  const usuarioId = formData.get("id")?.toString();
  if (!usuarioId) throw new Error("ID faltante");
  await actualizarUsuario(usuarioId, formData);
}

export default async function EditarUsuarioPage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const repo = AppDataSource.getRepository(Usuario);
  const usuarioRaw = await repo.query(
    `SELECT TOP 1 * FROM Usuario WHERE id = ${id}`
  );
  const usuario = usuarioRaw[0];
  if (!usuario) throw new Error("usuario no encontrado");

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Editar Usuario</h1>
      <form action={action} className="row g-3" autoComplete="off">
        <input type="hidden" name="id" value={id.toString()} />
        <UsuarioForm
          initialData={{
            nombres: usuario.nombres,
            usuario: usuario.usuario,
            tipo: usuario.tipo,
            estado: usuario.estado,
          }}
        />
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
