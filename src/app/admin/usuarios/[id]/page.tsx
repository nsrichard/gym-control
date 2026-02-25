import { UsuarioForm } from "@/app/admin/usuarios/UsuarioForm";
import { AppDataSource } from "@/lib/data-source";
import { Usuario } from "@/entities/Usuario";

export default async function VerUsuarioPage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const usuarioRaw = await AppDataSource.getRepository(Usuario).query(
    `SELECT TOP 1 * FROM Usuario WHERE id = ${id}`
  );
  const usuario = usuarioRaw[0];
  if (!usuario) throw new Error("usuario no encontrado");

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Datos del usuario</h1>
      <form className="row g-3" autoComplete="Off">
        <UsuarioForm
          initialData={{
            nombres: usuario.nombres,
            usuario: usuario.usuario,
            tipo: usuario.tipo,
            estado: usuario.estado,
          }}
          readOnly
        />
        <div className="col-12 mt-3">
          <a href="/admin/usuarios" className="btn btn-secondary">
            Volver
          </a>
        </div>
      </form>
    </main>
  );
}
