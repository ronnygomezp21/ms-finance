import type { DeepPartial } from 'typeorm';
import type { PaginationResult } from '../../../../shared/helpers/pagination-result.helper';
import type { SupplierAuditEntity } from '../entities/supplier-audit.entity';
import type { SupplierContactEntity } from '../entities/supplier-contact.entity';
import type { SupplierExternalPaymentEntity } from '../entities/supplier-external-payment.entity';
import type { SupplierQuotaHistoryEntity } from '../entities/supplier-quota-history.entity';
import type { SupplierRetentionEntity } from '../entities/supplier-retention.entity';
import type { SupplierThirdPartyAccountEntity } from '../entities/supplier-third-party-account.entity';
import type { SupplierEntity } from '../entities/supplier.entity';

export const SUPPLIER_REPOSITORY = Symbol('SUPPLIER_REPOSITORY');

export type CreateSupplierData = DeepPartial<SupplierEntity> & {
  contacts: DeepPartial<SupplierContactEntity>[];
  thirdPartyAccounts?: DeepPartial<SupplierThirdPartyAccountEntity>[];
  externalPayments?: DeepPartial<SupplierExternalPaymentEntity>[];
  retentions?: DeepPartial<SupplierRetentionEntity>[];
};

export interface FindSuppliersOptions {
  page: number;
  limit: number;
  search?: string;
  status?: string;
}

export interface ISupplierRepository {
  // ── FASE 1: Alta ──
  create(
    data: CreateSupplierData,
  ): Promise<SupplierEntity>;
  findByIdentification(
    identification: string,
  ): Promise<SupplierEntity | null>;
  findByFirstTenDigits(
    digits: string,
  ): Promise<SupplierEntity | null>;
  generateSupplierCode(): Promise<string>;
  findByNameSimilarity(
    name: string,
  ): Promise<SupplierEntity | null>;
  findContactByEmails( // [BUGFIX #005]
    emails: string[],
    excludeSupplierId?: string,
  ): Promise<SupplierContactEntity | null>;

  // ── FASE 2: Consulta ──
  findAll(
    options: FindSuppliersOptions,
  ): Promise<PaginationResult<SupplierEntity>>;
  findById(id: string): Promise<SupplierEntity | null>;

  // ── FASE 3: Modificación ──
  update(
    id: string,
    data: DeepPartial<SupplierEntity>,
    auditRecords: DeepPartial<SupplierAuditEntity>[],
    contacts?: DeepPartial<SupplierContactEntity>[],
    thirdPartyAccounts?: DeepPartial<SupplierThirdPartyAccountEntity>[],
    externalPayments?: DeepPartial<SupplierExternalPaymentEntity>[],
    retentions?: DeepPartial<SupplierRetentionEntity>[],
  ): Promise<SupplierEntity>;
  toggleStatus(
    id: string,
    status: string,
    auditRecord: DeepPartial<SupplierAuditEntity>,
  ): Promise<SupplierEntity>;

  // ── FASE 3/4: Auditoría ──
  saveAuditRecord(
    record: DeepPartial<SupplierAuditEntity>,
  ): Promise<void>;
  findAuditBySupplierId(
    supplierId: string,
    page: number,
    limit: number,
  ): Promise<PaginationResult<SupplierAuditEntity>>;

  // ── FASE 5: Reinicio de cupos ──
  resetQuotas(
    defaultQuotaAmount: number,
  ): Promise<number>;
  saveQuotaHistory(
    record: DeepPartial<SupplierQuotaHistoryEntity>,
  ): Promise<void>;
  hasResetRunThisYear(): Promise<boolean>;
}
