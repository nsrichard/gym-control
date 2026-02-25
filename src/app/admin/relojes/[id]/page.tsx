import { RelojForm } from "@/app/admin/relojes/RelojForm";
import { AppDataSource } from "@/lib/data-source";
import { Reloj } from "@/entities/Reloj";

export default async function VerRelojPage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const relojRaw = await AppDataSource.getRepository(Reloj).query(
    `SELECT TOP 1 * FROM Reloj WHERE id = ${id}`
  );
  const reloj = relojRaw[0];
  if (!reloj) throw new Error("reloj no encontrado");

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Datos del reloj</h1>
      <form className="row g-3" autoComplete="Off">
        <RelojForm
          initialData={{
            nombre: reloj.nombre,
            ip: reloj.ip,
            puerto: reloj.puerto,
            tipo: reloj.tipo,
            estado: reloj.estado,
          }}
          readOnly
        />
        <div className="col-12 mt-3">
          <a href="/admin/relojes" className="btn btn-secondary">
            Volver
          </a>
        </div>
      </form>
    </main>
  );
}
