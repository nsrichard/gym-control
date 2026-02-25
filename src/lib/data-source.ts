import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

import { Cliente } from "@/entities/Cliente";
import { ClienteFoto } from "@/entities/ClienteFoto";
import { Paquete } from "@/entities/Paquete";
import { Reloj } from "@/entities/Reloj";
import { Usuario } from "@/entities/Usuario";
import { Marcaciones } from "@/entities/Marcaciones";
import { Venta } from "@/entities/Venta";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mssql",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "1433"),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: false,
  entities: [Cliente, ClienteFoto, Paquete, Reloj, Usuario, Marcaciones, Venta],
  options: {
    encrypt: false,
  },
});
