import { AppDataSource } from "@/lib/data-source";
import { Usuario } from "@/entities/Usuario";
import { createHash } from "crypto";

/**
 * Verifica las credenciales de un usuario.
 * Retorna el usuario si coinciden; de lo contrario, null.
 */
export async function verificarUsuario(user: string, plainPassword: string) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();

  const clave = toMD5(plainPassword).toString();

  const usuarioRaw = await AppDataSource.getRepository(Usuario).query(
    `SELECT TOP 1 * FROM Usuario WHERE usuario = '${user}' AND clave='${clave}' AND estado=1 `
  );
  const usuario = usuarioRaw[0];
  if (!usuario) return null;

  return usuario || null;
}

function toMD5(text: string) {
  return createHash("md5").update(text).digest("hex");
}
