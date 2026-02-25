import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany
} from 'typeorm';
import { Cliente } from './Cliente';
import { BiometriaReloj } from './BiometriaReloj';

@Entity()
export class Biometria {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cliente, cliente => cliente.biometria, { nullable: false })
  @JoinColumn({ name: 'id_cliente' })
  cliente: Cliente;

  @Column({ type: 'text', nullable: true })
  cara: string;

  @Column({ type: 'text', nullable: true })
  huella1: string;

  @Column({ type: 'text', nullable: true })
  huella2: string;

  @Column({ type: 'text', nullable: true })
  huella3: string;

  @Column({ type: 'text', nullable: true })
  huella4: string;

  @Column({ type: 'text', nullable: true })
  huella5: string;

  @Column({ type: 'text', nullable: true })
  huella6: string;

  @Column({ type: 'text', nullable: true })
  huella7: string;

  @Column({ type: 'text', nullable: true })
  huella8: string;

  @Column({ type: 'text', nullable: true })
  huella9: string;

  @Column({ type: 'text', nullable: true })
  huella10: string;

  @Column({ type: 'varbinary', nullable: true })
  bcara: Buffer;

  @Column({ type: 'varbinary', nullable: true })
  bhuella1: Buffer;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  updated_at: Date;

  @OneToMany(() => BiometriaReloj, br => br.biometria)
  biometriaRelojes?: BiometriaReloj[];
}
