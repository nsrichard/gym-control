"use server";

import { Paquete } from "@/entities/Paquete";
import { Venta } from "@/entities/Venta";
import { AppDataSource } from "@/lib/data-source";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function crearVenta(formData: FormData) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();

  const repo = AppDataSource.getRepository(Venta);

  const id_cliente = parseInt(formData.get("id_cliente") as string, 10) || null;
  const id_paquete = parseInt(formData.get("id_paquete") as string, 10) || null;
  const id_usuario = parseInt(formData.get("id_usuario") as string, 10) || null;
  if (!id_paquete || !id_cliente) {
    throw new Error("Seleccionar cliente y plan");
  }

  const nuevo = repo.create({
    id_cliente: id_cliente,
    id_paquete: id_paquete,
    id_usuario: id_usuario,
    cancelado: 1,
    total_venta: parseFloat(formData.get("total_venta") as string) || 0,
    entregado: parseFloat(formData.get("entregado") as string) || 0,
    cambio: parseFloat(formData.get("cambio") as string) || 0,
    fecha: new Date(),
    hora_inicio: convertirHoraComoDate(formData.get("hora_inicio")),
    hora_fin: convertirHoraComoDate(formData.get("hora_fin")),
    fecha_desde: formData.get("fecha_desde")
      ? new Date(formData.get("fecha_desde") as string)
      : null,
    fecha_hasta: formData.get("fecha_hasta")
      ? new Date(formData.get("fecha_hasta") as string)
      : null,
    tipo_pago: parseFloat(formData.get("tipo_pago") as string) || 0,
  });
  await repo.save(nuevo);
  nuevo.id;

  revalidatePath("/admin/ventas/" + nuevo.id);
  redirect("/admin/ventas/" + nuevo.id);
}

export async function getVentaPorId(id: string): Promise<Venta | null> {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const repo = AppDataSource.getRepository(Venta);

    // Para SQL Server 2008, evitamos métodos que generen SQL complejo o subqueries.
    const venta = await repo
      .createQueryBuilder("venta")
      .where("venta.id = :id", { id: parseInt(id, 10) })
      .getOne();

    return venta ?? null;
  } catch (error) {
    console.error("Error al obtener venta por ID:", error);
    return null;
  }
}

export async function anularVenta(formData: FormData) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const id = formData.get("id")?.toString();
    if (!id) throw new Error("ID no proporcionado");

    const repo = AppDataSource.getRepository(Venta);

    await repo.update(id, {
      anulado: 1,
    });

    redirect("/admin/ventas?message=deleted");
  } catch (error) {
    console.error("Error al eliminar ventas:", error);
    redirect("/admin/ventas?message=not-deleted");
  }
}

export async function getPlanes() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  const repo = AppDataSource.getRepository(Paquete);
  const paquetes = await repo
    .createQueryBuilder("p")
    .select()
    .where("p.estado = :estado", { estado: 1 })
    .orderBy("p.nombre", "ASC")
    .getMany();

  return paquetes.map((p) => ({
    id: p.id,
    nombre: p.nombre,
  }));
}

function convertirHoraComoDate(hora: FormDataEntryValue | null): Date | null {
  if (typeof hora === "string" && /^\d{2}:\d{2}$/.test(hora)) {
    return new Date(`1970-01-01T${hora}:00`);
  }
  return null;
}
