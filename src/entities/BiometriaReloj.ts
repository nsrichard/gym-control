import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn
} from 'typeorm';
import { Biometria } from './Biometria';
import { Reloj } from './Reloj';

@Entity()
export class BiometriaReloj {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Biometria, b => b.biometriaRelojes, { nullable: false })
  @JoinColumn({ name: 'id_biometria' })
  biometria: Biometria;

  @ManyToOne(() => Reloj, r => r.biometriaRelojes, { nullable: false })
  @JoinColumn({ name: 'id_reloj' })
  reloj: Reloj;

  @Column({ default: 0 })
  subido: number;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  updated_at: Date;
}
