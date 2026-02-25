import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Usuario } from "./Usuario";
import { Cliente } from "./Cliente";
import { Paquete } from "./Paquete";
import { CajaCierre } from "./CajaCierre";

@Entity()
export class Venta {
  @PrimaryGeneratedColumn()
  id: number;

  //@ManyToOne(() => Usuario, usuario => usuario.ventas, { nullable: false })
  //@JoinColumn({ name: 'id_usuario' })
  //usuario: Usuario;

  //@ManyToOne(() => Cliente, cliente => cliente.ventas, { nullable: true })
  //@JoinColumn({ name: 'id_cliente' })
  //cliente?: Cliente;

  //@ManyToOne(() => Paquete, paquete => paquete.ventas, { nullable: true })
  //@JoinColumn({ name: 'id_paquete' })
  //paquete?: Paquete;

  //@ManyToOne(() => CajaCierre, cc => cc.ventas, { nullable: true })
  //@JoinColumn({ name: 'id_cajacierre' })
  //cajacierre?: CajaCierre;

  @Column({ nullable: false }) id_usuario: number;
  @Column({ nullable: false }) id_cliente: number;
  @Column({ nullable: false }) id_paquete: number;
  @Column({ nullable: false, default: 0 }) id_cajacierre: number;

  @Column({ nullable: true }) nit: string;
  @Column({ nullable: true }) razon_social: string;
  @Column({ type: "text", nullable: true }) qr: string;

  @Column({ default: 0 }) num_factura: number;
  @Column({ nullable: true }) cod_control: string;
  @Column({ nullable: true }) num_autorizacion: string;

  @Column({ default: 0 }) cancelado: number;
  @Column({ type: "datetime" }) fecha: Date;

  @Column({ default: 0 }) anulado: number;
  @Column({ type: "varchar", length: "max", nullable: true })
  detalle_anulado: string;

  @Column({ type: "float", default: 0 }) total_venta: number;
  @Column({ type: "float", default: 0 }) descuento: number;
  @Column({ type: "float", default: 0 }) entregado: number;
  @Column({ type: "float", default: 0 }) cambio: number;

  @Column({ type: "datetime", nullable: true }) fecha_desde: Date;
  @Column({ type: "datetime", nullable: true }) fecha_hasta: Date;
  @Column({ type: "datetime", nullable: true }) hora_inicio: Date;
  @Column({ type: "datetime", nullable: true }) hora_fin: Date;

  @Column({ nullable: true }) autorizado: number;
  @Column({ default: 0 }) acceso_full: number;
  @Column({ default: 0 }) tipo_pago: number;

  @Column({ type: "datetime", default: () => "getdate()", nullable: true })
  created_at: Date;

  @Column({ type: "datetime", default: () => "getdate()", nullable: true })
  updated_at: Date;
}
