"use server";

import { Reloj } from "@/entities/Reloj";
import { AppDataSource } from "@/lib/data-source";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function actualizarReloj(id: string, formData: FormData) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();

  let relojId = parseInt(id, 10);
  const repo = AppDataSource.getRepository(Reloj);

  const nombre = formData.get("nombre")?.toString()?.trim();
  const ip = formData.get("ip")?.toString()?.trim();
  if (!nombre || !ip) {
    throw new Error("Nombres y IP son obligatorios");
  }

  if (!relojId || relojId == 0) {
    const nuevo = repo.create({
      nombre: nombre,
      ip: ip,
      puerto: formData.get("puerto")?.toString(),
      tipo: formData.get("tipo")?.toString(),
      horainicio: new Date(`1970-01-01T00:00:00`),
      horafin: new Date(`1970-01-01T00:00:00`),
      estado: parseInt(formData.get("estado") as string, 10) || 0,
    });
    await repo.save(nuevo);
    relojId = nuevo.id;
  } else {
    await repo.update(relojId, {
      nombre: nombre,
      ip: ip,
      puerto: formData.get("puerto")?.toString(),
      tipo: formData.get("tipo")?.toString(),
      horainicio: new Date(`1970-01-01T00:00:00`),
      horafin: new Date(`1970-01-01T00:00:00`),
      estado: parseInt(formData.get("estado") as string, 10) || 0,
    });
  }

  revalidatePath("/admin/relojes");
  redirect("/admin/relojes?message=success");
}

export async function getRelojPorId(id: string): Promise<Reloj | null> {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const repo = AppDataSource.getRepository(Reloj);

    // Para SQL Server 2008, evitamos métodos que generen SQL complejo o subqueries.
    const reloj = await repo
      .createQueryBuilder("reloj")
      .where("reloj.id = :id", { id: parseInt(id, 10) })
      .getOne();

    return reloj ?? null;
  } catch (error) {
    console.error("Error al obtener reloj por ID:", error);
    return null;
  }
}

export async function eliminarReloj(formData: FormData) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const id = formData.get("id")?.toString();
    if (!id) throw new Error("ID no proporcionado");

    const repo = AppDataSource.getRepository(Reloj);

    await repo.delete(parseInt(id, 10));

    redirect("/admin/relojes?message=deleted");
  } catch (error) {
    console.error("Error al eliminar relojes:", error);
    redirect("/admin/relojes?message=not-deleted");
  }
}
