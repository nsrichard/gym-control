import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Venta } from './Venta';

@Entity()
export class CajaCierre {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: 0 }) bs200: number;
  @Column({ default: 0 }) bs100: number;
  @Column({ default: 0 }) bs50: number;
  @Column({ default: 0 }) bs20: number;
  @Column({ default: 0 }) bs10: number;
  @Column({ default: 0 }) bs5: number;
  @Column({ default: 0 }) bs2: number;
  @Column({ default: 0 }) bs1: number;
  @Column({ default: 0 }) ctvs50: number;
  @Column({ default: 0 }) ctvs20: number;
  @Column({ default: 0 }) ctvs10: number;

  @Column({ type: 'decimal', default: 0 })
  saldo_inicial: number;

  @Column({ type: 'datetime', nullable: true })
  fecha: Date;

  @Column({ type: 'datetime', default: () => 'getdate()', nullable: true })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'getdate()', nullable: true })
  updated_at: Date;

  @OneToMany(() => Venta, venta => venta.cajacierre)
  ventas?: Venta[];
}
