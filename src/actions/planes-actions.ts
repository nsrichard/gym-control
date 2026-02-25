"use server";

import { actualizarPlan } from "./planes";

export async function crearPlan(formData: FormData) {
  return actualizarPlan("0", formData); // creación
}

export async function actualizarPlanPorId(id: string, formData: FormData) {
  return actualizarPlan(id, formData); // edición
}
