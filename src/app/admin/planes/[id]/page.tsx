import { PlanForm } from "@/app/admin/planes/PlanForm";
import { AppDataSource } from "@/lib/data-source";
import { Paquete } from "@/entities/Paquete";

export function extraerHoraParaInput(fechaString: string) {
  const date = new Date(fechaString);
  const horas = date.getHours().toString().padStart(2, "0");
  const minutos = date.getMinutes().toString().padStart(2, "0");
  return `${horas}:${minutos}`;
}

export default async function VerPlanPage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const planRaw = await AppDataSource.getRepository(Paquete).query(
    `SELECT TOP 1 * FROM Paquete WHERE id = ${id}`
  );
  const plan = planRaw[0];
  if (!plan) throw new Error("Paquete no encontrado");

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Datos del plan</h1>
      <form className="row g-3" autoComplete="Off">
        <PlanForm
          initialData={{
            nombre: plan.nombre,
            precio: plan.precio,
            dias: plan.dias,
            horainicio: plan.horainicio
              ? extraerHoraParaInput(plan.horainicio)
              : "",
            horafin: plan.horafin ? extraerHoraParaInput(plan.horafin) : "",
            lunes: plan.lunes,
            martes: plan.martes,
            miercoles: plan.miercoles,
            jueves: plan.jueves,
            viernes: plan.viernes,
            sabado: plan.sabado,
            domingo: plan.domingo,
            estado: plan.estado,
            souvenir: plan.souvenir,
            acceso_full: plan.acacceso_full,
          }}
          readOnly
        />
        <div className="col-12 mt-3">
          <a href="/admin/planes" className="btn btn-secondary">
            Volver
          </a>
        </div>
      </form>
    </main>
  );
}
