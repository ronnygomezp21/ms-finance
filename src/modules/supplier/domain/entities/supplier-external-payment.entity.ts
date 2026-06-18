// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SupplierEntity } from './supplier.entity';

@Entity({ schema: 'accounting', name: 'supplier_external_payment' })
export class SupplierExternalPaymentEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  supplierId!: string;

  @Column({ type: 'varchar', length: 50 })
  swiftCode!: string;

  @Column({ type: 'varchar', length: 10 })
  shippingCosts!: string;

  @Column({ type: 'varchar', length: 100 })
  reference!: string;

  @Column({ type: 'varchar', length: 50 })
  relationship!: string;

  @Column({ type: 'boolean', default: false })
  hasIntermediaryBank!: boolean;

  @Column({ type: 'varchar', length: 50, nullable: true })
  intermediarySwiftCode!: string | null;

  // ── Relación ──

  @ManyToOne(() => SupplierEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'supplierId' })
  supplier!: SupplierEntity;
}
