"use server";

import { createHash } from "crypto";
import { Usuario } from "@/entities/Usuario";
import { AppDataSource } from "@/lib/data-source";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function actualizarUsuario(id: string, formData: FormData) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();

  let usuarioId = parseInt(id, 10);
  const repo = AppDataSource.getRepository(Usuario);

  const nombres = formData.get("nombres")?.toString()?.trim();
  const usuario = formData.get("usuario")?.toString()?.trim();
  const clave = formData.get("clave")?.toString()?.trim();
  if (!nombres || !usuario) {
    throw new Error("Nombres y usuario son obligatorios");
  }

  if (!usuarioId || usuarioId == 0) {
    const nuevo = repo.create({
      nombres: nombres,
      usuario: usuario,
      clave: toMD5(clave as string),
      tipo: formData.get("tipo")?.toString(),
      estado: parseInt(formData.get("estado") as string, 10) || 0,
    });
    await repo.save(nuevo);
    usuarioId = nuevo.id;
  } else {
    await repo.update(
      usuarioId,
      clave == ""
        ? {
            nombres: nombres,
            usuario: usuario,
            tipo: formData.get("tipo")?.toString(),
            estado: parseInt(formData.get("estado") as string, 10) || 0,
          }
        : {
            nombres: nombres,
            usuario: usuario,
            clave: toMD5(clave as string),
            tipo: formData.get("tipo")?.toString(),
            estado: parseInt(formData.get("estado") as string, 10) || 0,
          }
    );
  }

  revalidatePath("/admin/usuarios");
  redirect("/admin/usuarios?message=success");
}

export async function getUsuarioPorId(id: string): Promise<Usuario | null> {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const repo = AppDataSource.getRepository(Usuario);

    // Para SQL Server 2008, evitamos métodos que generen SQL complejo o subqueries.
    const usuario = await repo
      .createQueryBuilder("usuario")
      .where("usuario.id = :id", { id: parseInt(id, 10) })
      .getOne();

    return usuario ?? null;
  } catch (error) {
    console.error("Error al obtener usuario por ID:", error);
    return null;
  }
}

export async function eliminarUsuario(formData: FormData) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const id = formData.get("id")?.toString();
    if (!id) throw new Error("ID no proporcionado");

    const repo = AppDataSource.getRepository(Usuario);

    await repo.delete(parseInt(id, 10));

    redirect("/admin/usuarios?message=deleted");
  } catch (error) {
    console.error("Error al eliminar usuarios:", error);
    redirect("/admin/usuarios?message=not-deleted");
  }
}

function toMD5(text: string) {
  return createHash("md5").update(text).digest("hex");
}
