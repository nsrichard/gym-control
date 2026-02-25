"use server";

import { Paquete } from "@/entities/Paquete";
import { AppDataSource } from "@/lib/data-source";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function actualizarPlan(id: string, formData: FormData) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();

  let planId = parseInt(id, 10);
  const repo = AppDataSource.getRepository(Paquete);

  const nombre = formData.get("nombre")?.toString()?.trim();
  const precio = formData.get("precio")?.toString()?.trim();
  if (!nombre || !precio) {
    throw new Error("Nombres y Precio son obligatorios");
  }

  if (!planId || planId == 0) {
    const nuevo = repo.create({
      nombre: nombre,
      precio: parseFloat(precio),
      dias: parseInt(formData.get("dias") as string, 10) || 0,
      horainicio: convertirHoraComoDate(formData.get("horainicio")),
      horafin: convertirHoraComoDate(formData.get("horafin")),
      lunes: formData.get("lunes") ? 1 : 0,
      martes: formData.get("martes") ? 1 : 0,
      miercoles: formData.get("miercoles") ? 1 : 0,
      jueves: formData.get("jueves") ? 1 : 0,
      viernes: formData.get("viernes") ? 1 : 0,
      sabado: formData.get("sabado") ? 1 : 0,
      domingo: formData.get("domingo") ? 1 : 0,
      estado: parseInt(formData.get("estado") as string, 10) || 0,
      souvenir: parseInt(formData.get("souvenir") as string, 10) || 0,
      acceso_full: parseInt(formData.get("acceso_full") as string, 10) || 0,
    });
    await repo.save(nuevo);
    planId = nuevo.id;
  } else {
    await repo.update(planId, {
      nombre: nombre,
      precio: parseFloat(precio),
      dias: parseInt(formData.get("dias") as string, 10) || 0,
      horainicio: convertirHoraComoDate(formData.get("horainicio")),
      horafin: convertirHoraComoDate(formData.get("horafin")),
      lunes: formData.get("lunes") ? 1 : 0,
      martes: formData.get("martes") ? 1 : 0,
      miercoles: formData.get("miercoles") ? 1 : 0,
      jueves: formData.get("jueves") ? 1 : 0,
      viernes: formData.get("viernes") ? 1 : 0,
      sabado: formData.get("sabado") ? 1 : 0,
      domingo: formData.get("domingo") ? 1 : 0,
      estado: parseInt(formData.get("estado") as string, 10) || 0,
      souvenir: parseInt(formData.get("souvenir") as string, 10) || 0,
      acceso_full: parseInt(formData.get("acceso_full") as string, 10) || 0,
    });
  }

  revalidatePath("/admin/planes");
  redirect("/admin/planes?message=success");
}

export async function getPlanPorId(id: string): Promise<Paquete | null> {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const repo = AppDataSource.getRepository(Paquete);

    // Para SQL Server 2008, evitamos métodos que generen SQL complejo o subqueries.
    const paquete = await repo
      .createQueryBuilder("paquete")
      .where("paquete.id = :id", { id: parseInt(id, 10) })
      .getOne();

    return paquete ?? null;
  } catch (error) {
    console.error("Error al obtener paquete por ID:", error);
    return null;
  }
}

export async function eliminarPlan(formData: FormData) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const id = formData.get("id")?.toString();
    if (!id) throw new Error("ID no proporcionado");

    const repo = AppDataSource.getRepository(Paquete);

    await repo.delete(parseInt(id, 10));

    redirect("/admin/planes?message=deleted");
  } catch (error) {
    console.error("Error al eliminar planes:", error);
    redirect("/admin/planes?message=not-deleted");
  }
}

function convertirHoraComoDate(hora: FormDataEntryValue | null): Date | null {
  if (typeof hora === "string" && /^\d{2}:\d{2}$/.test(hora)) {
    return new Date(`1970-01-01T${hora}:00`);
  }
  return null;
}
