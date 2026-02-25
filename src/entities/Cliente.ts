import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ClienteFoto } from './ClienteFoto';

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  codigo: string;

  @Column({ nullable: true })
  nombres: string;

  @Column({ nullable: true })
  apellidos: string;

  @Column({ nullable: true })
  direccion: string;

  @Column({ nullable: true })
  telefono: string;

  @Column({ type: 'datetime', nullable: true })
  fechanacimiento: Date | null;

  @Column({ nullable: true })
  ci: string;

  @Column({ nullable: true })
  email: string;

  @Column({ type: 'text', nullable: true })
  otros: string;

  @Column({ nullable: true })
  estado: number;

  @Column({ default: 'Cliente' })
  tipo: string;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  updated_at: Date;

  @OneToMany(() => ClienteFoto, foto => foto.cliente)
  fotos?: ClienteFoto[];
}
