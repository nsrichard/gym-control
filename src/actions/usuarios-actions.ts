"use server";

import { actualizarUsuario } from "./usuarios";

export async function crearUsuario(formData: FormData) {
  return actualizarUsuario("0", formData); // creación
}

export async function actualizarUsuarioPorId(id: string, formData: FormData) {
  return actualizarUsuario(id, formData); // edición
}
