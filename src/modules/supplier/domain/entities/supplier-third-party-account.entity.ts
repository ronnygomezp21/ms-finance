// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SupplierEntity } from './supplier.entity';

@Entity({ schema: 'accounting', name: 'supplier_third_party_account' })
export class SupplierThirdPartyAccountEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  supplierId!: string;

  @Column({ type: 'varchar', length: 300 })
  beneficiary!: string;

  @Column({ type: 'varchar', length: 30 })
  identificationType!: string;

  @Column({ type: 'varchar', length: 40 })
  paymentId!: string;

  @Column({ type: 'varchar', length: 150 })
  bankName!: string;

  @Column({ type: 'varchar', length: 30 })
  accountType!: string;

  @Column({ type: 'varchar', length: 30 })
  accountNumber!: string;

  // ── Relación ──

  @ManyToOne(() => SupplierEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'supplierId' })
  supplier!: SupplierEntity;
}
