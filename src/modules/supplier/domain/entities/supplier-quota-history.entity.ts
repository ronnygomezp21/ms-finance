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

@Entity({ schema: 'accounting', name: 'supplier_quota_history' })
export class SupplierQuotaHistoryEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  supplierId!: string;

  @Column({ type: 'int' })
  year!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  quotaAssigned!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalBilled!: number;

  @Column({ type: 'varchar', length: 100 })
  executedBy!: string;

  @CreateDateColumn({ type: 'timestamp' })
  executedAt!: Date;

  // ── Relación (NO cascade delete — historial se conserva) ──

  @ManyToOne(() => SupplierEntity)
  @JoinColumn({ name: 'supplierId' })
  supplier!: SupplierEntity;
}
