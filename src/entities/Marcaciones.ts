import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn
} from 'typeorm';
import { Cliente } from './Cliente';
import { Usuario } from './Usuario';

@Entity()
export class Marcaciones {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cliente, cliente => cliente.marcaciones, { nullable: true })
  @JoinColumn({ name: 'id_cliente' })
  cliente?: Cliente;

  @ManyToOne(() => Usuario, usuario => usuario.marcaciones, { nullable: true })
  @JoinColumn({ name: 'id_usuario' })
  usuario?: Usuario;

  @Column({ type: 'datetime' })
  fecha: Date;

  @Column({ nullable: true })
  permitido: number;

  @Column({ length: 50, nullable: true })
  dispositivo: string;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  updated_at: Date;
}
