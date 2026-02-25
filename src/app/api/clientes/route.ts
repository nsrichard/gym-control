import { NextResponse } from "next/server";
import { AppDataSource } from "@/lib/data-source";
import { Cliente } from "@/entities/Cliente";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Cliente);
  const resultados = await repo
    .createQueryBuilder("c")
    .select("TOP 10 *")
    .where("c.nombres LIKE :q", { q: `%${q}%` })
    .orderBy("c.nombres", "ASC")
    .getRawMany();

  return NextResponse.json(
    resultados.map((c) => ({
      id: c.id,
      nombres: c.codigo + " - " + c.nombres,
    }))
  );
}
