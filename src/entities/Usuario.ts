import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Marcaciones } from "./Marcaciones";
import { Venta } from "./Venta";

@Entity()
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  usuario: string;

  @Column({ nullable: true })
  clave: string;

  @Column({ nullable: true })
  tipo: string;

  @Column({ nullable: true })
  estado: number;

  @Column({ nullable: true })
  nombres: string;

  @Column({ type: "datetime", default: () => "getdate()" })
  created_at: Date;

  @Column({ type: "datetime", default: () => "getdate()" })
  updated_at: Date;

  //@OneToMany(() => Venta, (v) => v.usuario)
  //ventas?: Venta[];
}
