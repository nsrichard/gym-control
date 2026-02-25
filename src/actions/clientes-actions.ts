'use server';

import { actualizarCliente } from './clientes';

export async function crearCliente(formData: FormData) {
  return actualizarCliente('0', formData); // creación
}

export async function actualizarClientePorId(id: string, formData: FormData) {
  return actualizarCliente(id, formData); // edición
}
