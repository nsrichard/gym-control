"use server";

import { crearVenta, getPlanes } from "./ventas";

export async function nuevaVenta(formData: FormData) {
  return crearVenta(formData);
}

export async function getPaquetes() {
  return getPlanes();
}

/*
export async function actualizarUsuarioPorId(id: string, formData: FormData) {
  return actualizarUsuario(id, formData); // edición
}
  */
