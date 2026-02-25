import { RelojForm } from "@/app/admin/relojes/RelojForm";
import { actualizarReloj } from "@/actions/relojes";
import { AppDataSource } from "@/lib/data-source";
import { Reloj } from "@/entities/Reloj";
import { SubmitButton } from "@/components/SubmitButton";

// Server Action declarada aquí
export async function action(formData: FormData) {
  "use server";

  const relojId = formData.get("id")?.toString();
  if (!relojId) throw new Error("ID faltante");
  await actualizarReloj(relojId, formData);
}

export default async function EditarRelojPage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const repo = AppDataSource.getRepository(Reloj);
  const relojRaw = await repo.query(
    `SELECT TOP 1 * FROM Reloj WHERE id = ${id}`
  );
  const reloj = relojRaw[0];
  if (!reloj) throw new Error("reloj no encontrado");

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Editar Reloj</h1>
      <form action={action} className="row g-3" autoComplete="off">
        <input type="hidden" name="id" value={id.toString()} />
        <RelojForm
          initialData={{
            nombre: reloj.nombre,
            ip: reloj.ip,
            puerto: reloj.puerto,
            tipo: reloj.tipo,
            estado: reloj.estado,
          }}
        />
        <div className="col-12 mt-3">
          <SubmitButton />
          <a href="/admin/relojes" className="btn btn-secondary ms-2">
            Cancelar
          </a>
        </div>
      </form>
    </main>
  );
}
