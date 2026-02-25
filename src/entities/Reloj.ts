import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { BiometriaReloj } from "./BiometriaReloj";

@Entity()
export class Reloj {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ length: 50 })
  ip: string;

  @Column({ length: 50 })
  puerto: string;

  @Column({ length: 50 })
  tipo: string;

  @Column({ type: "datetime" })
  horainicio: Date;

  @Column({ type: "datetime" })
  horafin: Date;

  @Column({ default: 1 })
  estado: number;

  @Column({ type: "datetime", default: () => "getdate()" })
  created_at: Date;

  @Column({ type: "datetime", default: () => "getdate()" })
  updated_at: Date;
}
