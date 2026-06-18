// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SupplierEntity } from './supplier.entity';

@Entity({ schema: 'accounting', name: 'supplier_contact' })
export class SupplierContactEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  supplierId!: string;

  @Column({ type: 'varchar', length: 50 })
  contactType!: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  name!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true }) // [BUGFIX #002 | skill: ms-bugfix-skill]
  position!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  phoneType!: string | null;

  @Column({ type: 'varchar', length: 15, nullable: true })
  phoneNumber!: string | null;

  @Column({ type: 'varchar', length: 150 })
  email1!: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  email2!: string | null;

  // ── Relación ──

  @ManyToOne(() => SupplierEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'supplierId' })
  supplier!: SupplierEntity;
}
