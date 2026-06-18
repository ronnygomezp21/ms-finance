// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SupplierEntity } from './supplier.entity';

@Entity({ schema: 'accounting', name: 'supplier_audit' })
export class SupplierAuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  supplierId!: string;

  @Column({ type: 'varchar', length: 100 })
  fieldChanged!: string;

  @Column({ type: 'text', nullable: true })
  previousValue!: string | null;

  @Column({ type: 'text', nullable: true })
  newValue!: string | null;

  @Column({ type: 'text' })
  reason!: string;

  @Column({ type: 'varchar', length: 100 })
  modifiedBy!: string;

  @CreateDateColumn({ type: 'timestamp' })
  modifiedAt!: Date;

  // ── Relación (NO cascade delete — historial se conserva) ──

  @ManyToOne(() => SupplierEntity)
  @JoinColumn({ name: 'supplierId' })
  supplier!: SupplierEntity;
}
