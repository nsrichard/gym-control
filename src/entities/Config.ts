import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("PK__Config__3213E83F60A75C0F", ["id"], { unique: true })
@Entity("Config", { schema: "dbo" })
export class Config {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("varchar", { name: "clave", nullable: true, length: 255 })
  clave: string | null;

  @Column("varchar", { name: "valor", nullable: true, length: 255 })
  valor: string | null;

  @Column("datetime", {
    name: "created_at",
    nullable: true,
    default: () => "getdate()",
  })
  createdAt: Date | null;

  @Column("datetime", {
    name: "updated_at",
    nullable: true,
    default: () => "getdate()",
  })
  updatedAt: Date | null;
}
