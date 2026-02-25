// app/api/paquetes/[id]/route.ts
import { NextResponse } from "next/server";
import { AppDataSource } from "@/lib/data-source";
import { Paquete } from "@/entities/Paquete";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Paquete);
  const id = parseInt(params.id);
  const paquete = await repo
    .createQueryBuilder("p")
    .select("TOP 1 *")
    .where("p.id = :id", { id })
    .getRawOne();

  if (!paquete) {
    return NextResponse.json(
      { error: "Paquete no encontrado" },
      { status: 404 }
    );
  }

  // Calculamos qué días de la semana están activos
  const diasSemana = [
    { nombre: "Lunes", valor: paquete.lunes },
    { nombre: "Martes", valor: paquete.martes },
    { nombre: "Miércoles", valor: paquete.miercoles },
    { nombre: "Jueves", valor: paquete.jueves },
    { nombre: "Viernes", valor: paquete.viernes },
    { nombre: "Sábado", valor: paquete.sabado },
    { nombre: "Domingo", valor: paquete.domingo },
  ]
    .filter((d) => d.valor === 1)
    .map((d) => d.nombre);

  return NextResponse.json({
    dias: paquete.dias ?? 0,
    precio: paquete.precio ?? 0,
    hora_inicio: extraerHoraParaInput(paquete.horainicio?.toString()),
    hora_fin: extraerHoraParaInput(paquete.horafin?.toString()),
    dias_semana: diasSemana,
    souvenir: paquete.souvenir,
  });
}

function extraerHoraParaInput(fechaString: string) {
  const date = new Date(fechaString);
  const horas = date.getHours().toString().padStart(2, "0");
  const minutos = date.getMinutes().toString().padStart(2, "0");
  return `${horas}:${minutos}`;
}
