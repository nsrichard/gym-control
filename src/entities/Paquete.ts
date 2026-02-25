import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Venta } from "./Venta";

@Entity()
export class Paquete {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ type: "float", nullable: true })
  precio: number;

  @Column({ nullable: true })
  dias: number;

  @Column({ type: "datetime", nullable: true })
  horainicio: Date;

  @Column({ type: "datetime", nullable: true })
  horafin: Date;

  @Column({ default: 0 })
  lunes: number;

  @Column({ default: 0 })
  martes: number;

  @Column({ default: 0 })
  miercoles: number;

  @Column({ default: 0 })
  jueves: number;

  @Column({ default: 0 })
  viernes: number;

  @Column({ default: 0 })
  sabado: number;

  @Column({ default: 0 })
  domingo: number;

  @Column({ nullable: true })
  estado: number;

  @Column({ default: 0 })
  souvenir: number;

  @Column({ default: 0 })
  acceso_full: number;

  @Column({ type: "datetime", default: () => "getdate()" })
  created_at: Date;

  @Column({ type: "datetime", default: () => "getdate()" })
  updated_at: Date;
}
