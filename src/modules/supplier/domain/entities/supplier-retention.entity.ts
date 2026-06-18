// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SupplierEntity } from './supplier.entity';

@Entity({ schema: 'accounting', name: 'supplier_retention' })
export class SupplierRetentionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  supplierId!: string;

  @Column({ type: 'varchar', length: 20 })
  status!: string;

  @Column({ type: 'date' })
  effectiveDate!: Date;

  @Column({ type: 'varchar', length: 20 })
  regulatoryEntity!: string;

  @Column({ type: 'varchar', length: 50 })
  retentionType!: string;

  @Column({ type: 'varchar', length: 20 })
  retentionCode!: string;

  // ── Relación ──

  @ManyToOne(() => SupplierEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'supplierId' })
  supplier!: SupplierEntity;
}
