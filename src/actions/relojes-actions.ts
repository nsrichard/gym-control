"use server";

import { actualizarReloj } from "./relojes";

export async function crearReloj(formData: FormData) {
  return actualizarReloj("0", formData); // creación
}

export async function actualizarRelojPorId(id: string, formData: FormData) {
  return actualizarReloj(id, formData); // edición
}
