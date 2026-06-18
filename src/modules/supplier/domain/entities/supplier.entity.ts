// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { CatalogValue } from './catalog-value.interface';

/**
 * Entidad principal del proveedor.
 * Las relaciones @OneToMany se agregan por feature para evitar dependencias circulares
 * con las entidades hijas que ya tienen @ManyToOne apuntando a esta entidad.
 */
@Entity({ schema: 'accounting', name: 'supplier' })
export class SupplierEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 20, unique: true })
  supplierCode!: string;

  @Column({ type: 'varchar', length: 300 })
  name!: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  commercialName!: string | null;

  // ── Campos jsonb (11) — catálogos como snapshot ──

  @Column({ type: 'jsonb' })
  contributorType!: CatalogValue;

  @Column({ type: 'jsonb' })
  identificationType!: CatalogValue;

  @Column({ type: 'varchar', length: 40, unique: true })
  identification!: string;

  @Column({ type: 'jsonb' })
  frequency!: CatalogValue;

  @Column({ type: 'varchar', length: 20, default: 'ACTIVO' })
  status!: string;

  @Column({ type: 'jsonb' })
  residency!: CatalogValue;

  @Column({ type: 'jsonb' })
  classification!: CatalogValue;

  @Column({ type: 'jsonb' })
  country!: CatalogValue;

  @Column({ type: 'jsonb' })
  activityType!: CatalogValue;

  @Column({ type: 'varchar', length: 150 }) // [BUGFIX #001 | skill: ms-bugfix-skill]
  city!: string;

  @Column({ type: 'jsonb', nullable: true })
  province!: CatalogValue | null;

  @Column({ type: 'jsonb' })
  paymentMethod!: CatalogValue;

  @Column({ type: 'jsonb', nullable: true })
  bankCountry!: CatalogValue | null;

  // ── Campos de residencia extranjera ──

  @Column({ type: 'varchar', length: 100, nullable: true })
  residentPaymentType!: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  fiscalRegimeType!: string | null;

  @Column({ type: 'boolean', nullable: true })
  applyDoubleTaxation!: boolean | null;

  @Column({ type: 'boolean', nullable: true })
  applyLegalRegulations!: boolean | null;

  // ── Dirección y contacto ──

  @Column({ type: 'varchar', length: 500 })
  fiscalAddress!: string;

  @Column({ type: 'varchar', length: 150 })
  email!: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  phoneType!: string | null;

  @Column({ type: 'varchar', length: 15, nullable: true })
  phoneNumber!: string | null;

  // ── Datos fiscales nacionales ──

  @Column({ type: 'varchar', length: 50, nullable: true })
  taxpayerCategory!: string | null;

  @Column({ type: 'boolean', default: false })
  largeTaxpayer!: boolean;

  @Column({ type: 'boolean', default: false })
  nonProfit!: boolean;

  @Column({ type: 'boolean', default: false })
  qualifiedArtisan!: boolean;

  @Column({ type: 'boolean', default: false })
  accountingRequired!: boolean;

  // ── Tipo de actividad comercial ──

  @Column({ type: 'jsonb', nullable: true })
  serviceType!: string[] | null;

  @Column({ type: 'jsonb', nullable: true })
  goodType!: string[] | null;

  // ── Datos bancarios y de pago ──

  @Column({ type: 'int', default: 0 })
  paymentDays!: number;

  @Column({ type: 'varchar', length: 20, default: 'USD' })
  currency!: string;

  @Column({ type: 'varchar', length: 10, nullable: true, default: '022' })
  bankIdClassifier!: string | null;

  @Column({ type: 'varchar', length: 150, nullable: true })
  bankName!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  accountType!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  accountNumber!: string | null;

  @Column({ type: 'varchar', length: 300, nullable: true })
  accountHolder!: string | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  paymentId!: string | null;

  @Column({ type: 'varchar', length: 30, nullable: true })
  paymentIdType!: string | null;

  @Column({ type: 'boolean', default: false })
  thirdPartyPayment!: boolean;

  @Column({ type: 'boolean', default: false })
  externalPayment!: boolean;

  // ── Correos de pago ──

  @Column({ type: 'varchar', length: 150 })
  paymentEmail1!: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  paymentEmail2!: string | null;

  // ── Cupos ──

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  quotaAssigned!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  totalBilled!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  quotaBalance!: number;

  // ── Auditoría de creación ──

  @Column({ type: 'varchar', length: 100 })
  createdBy!: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt!: Date;
}
