"use server";

import { Cliente } from "@/entities/Cliente";
import { ClienteFoto } from "@/entities/ClienteFoto";
import { AppDataSource } from "@/lib/data-source";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getProximoId() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Cliente);
  const resultado = await repo.query("SELECT MAX(id) AS max FROM Cliente");
  const maxId = resultado[0]?.max || 0;
  return Number(maxId) + 1;
}

export async function actualizarCliente(id: string, formData: FormData) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();

  let clienteId = parseInt(id, 10);
  const repo = AppDataSource.getRepository(Cliente);
  const fotoRepo = AppDataSource.getRepository(ClienteFoto);

  const codigo = formData.get("codigo")?.toString()?.trim();
  const nombres = formData.get("nombres")?.toString()?.trim();
  const apellidos = formData.get("apellidos")?.toString()?.trim();
  if (!codigo || !nombres || !apellidos || !codigo) {
    throw new Error("Código, Nombres y Apellidos son obligatorios");
  }

  if (!clienteId || clienteId == 0) {
    const nuevo = repo.create({
      tipo: formData.get("tipo")?.toString() || "Cliente",
      codigo,
      nombres,
      apellidos,
      ci: formData.get("ci")?.toString(),
      direccion: formData.get("direccion")?.toString(),
      telefono: formData.get("telefono")?.toString(),
      email: formData.get("email")?.toString(),
      otros: formData.get("otros")?.toString(),
      fechanacimiento: formData.get("fechanacimiento")
        ? new Date(formData.get("fechanacimiento") as string)
        : null,
    });
    await repo.save(nuevo);
    clienteId = nuevo.id;
  } else {
    await repo.update(clienteId, {
      tipo: formData.get("tipo")?.toString() || "Cliente",
      codigo,
      nombres,
      apellidos,
      ci: formData.get("ci")?.toString(),
      direccion: formData.get("direccion")?.toString(),
      telefono: formData.get("telefono")?.toString(),
      email: formData.get("email")?.toString(),
      otros: formData.get("otros")?.toString(),
      fechanacimiento: formData.get("fechanacimiento")
        ? new Date(formData.get("fechanacimiento") as string)
        : null,
    });
  }

  const foto = formData.get("foto") as File;
  if (foto && foto.size > 0) {
    const arrayBuffer = await foto.arrayBuffer();
    const existente = await fotoRepo.query(
      `SELECT TOP 1 * FROM ClienteFoto WHERE id_cliente = ${clienteId}`
    );
    if (existente[0]) {
      await fotoRepo.update(
        { id_cliente: clienteId },
        { foto: Buffer.from(arrayBuffer) }
      );
    } else {
      await fotoRepo.save({
        id_cliente: clienteId,
        foto: Buffer.from(arrayBuffer),
      });
    }
  }

  revalidatePath("/admin/clientes");
  redirect("/admin/clientes?message=success");
}

export async function getClientePorId(id: string): Promise<Cliente | null> {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const repo = AppDataSource.getRepository(Cliente);

    // Para SQL Server 2008, evitamos métodos que generen SQL complejo o subqueries.
    const cliente = await repo
      .createQueryBuilder("cliente")
      .where("cliente.id = :id", { id: parseInt(id, 10) })
      .getOne();

    return cliente ?? null;
  } catch (error) {
    console.error("Error al obtener cliente por ID:", error);
    return null;
  }
}

export async function eliminarCliente(formData: FormData) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const id = formData.get("id")?.toString();
    if (!id) throw new Error("ID no proporcionado");

    const repoCliente = AppDataSource.getRepository(Cliente);
    const repoFoto = AppDataSource.getRepository(ClienteFoto);

    await repoFoto.delete({ id_cliente: parseInt(id, 10) });
    await repoCliente.delete(parseInt(id, 10));

    redirect("/admin/clientes?message=deleted");
  } catch (error) {
    console.error("Error al eliminar cliente:", error);
    redirect("/admin/clientes?message=not-deleted");
  }
}
