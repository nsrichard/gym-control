import { PlanForm } from "@/app/admin/planes/PlanForm";
import { actualizarPlan } from "@/actions/planes";
import { AppDataSource } from "@/lib/data-source";
import { Paquete } from "@/entities/Paquete";
import { SubmitButton } from "@/components/SubmitButton";

// Server Action declarada aquí
export async function action(formData: FormData) {
  "use server";

  const planId = formData.get("id")?.toString();
  if (!planId) throw new Error("ID faltante");
  await actualizarPlan(planId, formData);
}

export function extraerHoraParaInput(fechaString: string) {
  const date = new Date(fechaString);
  const horas = date.getHours().toString().padStart(2, "0");
  const minutos = date.getMinutes().toString().padStart(2, "0");
  return `${horas}:${minutos}`;
}

export default async function EditarPlanPage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const repo = AppDataSource.getRepository(Paquete);
  const planRaw = await repo.query(
    `SELECT TOP 1 * FROM Paquete WHERE id = ${id}`
  );
  const plan = planRaw[0];
  if (!plan) throw new Error("Cliente no encontrado");

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Editar Plan</h1>
      <form action={action} className="row g-3" autoComplete="off">
        <input type="hidden" name="id" value={id.toString()} />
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
        />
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
