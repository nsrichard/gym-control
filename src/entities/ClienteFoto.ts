import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'ClienteFoto' }) 
export class ClienteFoto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  id_cliente: number;

  @Column({ type: 'varbinary', nullable: true })
  foto: Buffer;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'getdate()' })
  updated_at: Date;
}
