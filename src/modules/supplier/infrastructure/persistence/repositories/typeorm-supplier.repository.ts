// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-001-alta-proveedor.md
//  | ticket: #001 #003 | model: claude-opus-4-6]
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, type DeepPartial, type Repository } from 'typeorm';
import { PaginationResult } from '../../../../../shared/helpers/pagination-result.helper';
import { SupplierEntity } from '../../../domain/entities/supplier.entity';
import { SupplierAuditEntity } from '../../../domain/entities/supplier-audit.entity';
import { SupplierContactEntity } from '../../../domain/entities/supplier-contact.entity';
import { SupplierExternalPaymentEntity } from '../../../domain/entities/supplier-external-payment.entity';
import { SupplierQuotaHistoryEntity } from '../../../domain/entities/supplier-quota-history.entity';
import { SupplierRetentionEntity } from '../../../domain/entities/supplier-retention.entity';
import { SupplierThirdPartyAccountEntity } from '../../../domain/entities/supplier-third-party-account.entity';
import type {
  CreateSupplierData,
  FindSuppliersOptions,
  ISupplierRepository,
} from '../../../domain/repositories/supplier.repository.interface';

@Injectable()
export class TypeOrmSupplierRepository implements ISupplierRepository {
  constructor(
    @InjectRepository(SupplierEntity)
    readonly repo: Repository<SupplierEntity>,
    private readonly dataSource: DataSource,
  ) {}

  // ── FASE 1: Alta ──

  async create(data: CreateSupplierData): Promise<SupplierEntity> {
    const {
      contacts,
      thirdPartyAccounts,
      externalPayments,
      retentions,
      ...supplierData
    } = data;

    return this.dataSource.transaction(async (manager) => {
      // 1. Crear y guardar proveedor
      const supplierRepo = manager.getRepository(SupplierEntity);
      const supplier = supplierRepo.create(supplierData);
      const saved = await supplierRepo.save(supplier);

      // 2. Crear contactos
      if (contacts?.length) {
        const contactRepo = manager.getRepository(SupplierContactEntity);
        const contactEntities = contacts.map((c) =>
          contactRepo.create({ ...c, supplierId: saved.id }),
        );
        await contactRepo.save(contactEntities);
      }

      // 3. Crear cuentas de terceros
      if (thirdPartyAccounts?.length) {
        const tpRepo = manager.getRepository(SupplierThirdPartyAccountEntity);
        const tpEntities = thirdPartyAccounts.map((t) =>
          tpRepo.create({ ...t, supplierId: saved.id }),
        );
        await tpRepo.save(tpEntities);
      }

      // 4. Crear pagos al exterior
      if (externalPayments?.length) {
        const epRepo = manager.getRepository(SupplierExternalPaymentEntity);
        const epEntities = externalPayments.map((e) =>
          epRepo.create({ ...e, supplierId: saved.id }),
        );
        await epRepo.save(epEntities);
      }

      // 5. Crear retenciones
      if (retentions?.length) {
        const retRepo = manager.getRepository(SupplierRetentionEntity);
        const retEntities = retentions.map((r) =>
          retRepo.create({ ...r, supplierId: saved.id }),
        );
        await retRepo.save(retEntities);
      }

      return saved;
    });
  }

  async findByIdentification(
    identification: string,
  ): Promise<SupplierEntity | null> {
    return this.repo.findOne({ where: { identification } });
  }

  async findByFirstTenDigits(digits: string): Promise<SupplierEntity | null> {
    return this.repo
      .createQueryBuilder('s')
      .where('LEFT(s.identification, 10) = :digits', { digits })
      .getOne();
  }

  async generateSupplierCode(): Promise<string> {
    const result = await this.repo
      .createQueryBuilder('s')
      .select('s.supplierCode')
      .orderBy('s.supplierCode', 'DESC')
      .limit(1)
      .getOne();

    if (!result) return 'PROV-0001';

    const lastNumber = Number.parseInt(
      result.supplierCode.replace('PROV-', ''),
      10,
    );
    const nextNumber = lastNumber + 1;
    return `PROV-${nextNumber.toString().padStart(4, '0')}`;
  }

  async findByNameSimilarity(name: string): Promise<SupplierEntity | null> {
    // Intenta pg_trgm (similarity > 0.8). Si la extensión no existe,
    // hace fallback a coincidencia exacta UPPER para no bloquear el MS.
    try {
      const result = await this.repo
        .createQueryBuilder('s')
        .where('similarity(s.name, :name) > 0.8', { name })
        .orderBy('similarity(s.name, :name)', 'DESC')
        .limit(1)
        .getOne();

      return result;
    } catch {
      // pg_trgm no disponible — fallback a match exacto (case insensitive)
      return this.repo
        .createQueryBuilder('s')
        .where('UPPER(s.name) = UPPER(:name)', { name })
        .getOne();
    }
  }

  // [BUGFIX #005] Verificar unicidad de email de contacto a nivel global
  async findContactByEmails(
    emails: string[],
    excludeSupplierId?: string,
  ): Promise<SupplierContactEntity | null> {
    if (!emails.length) return null;
    const contactRepo = this.dataSource.getRepository(SupplierContactEntity);
    const qb = contactRepo
      .createQueryBuilder('contact')
      .where('contact.email1 IN (:...emails)', { emails });
    if (excludeSupplierId) {
      qb.andWhere('contact.supplierId != :excludeSupplierId', {
        excludeSupplierId,
      });
    }
    return qb.getOne();
  }

  // ── FASE 2 ──
  async findAll(
    options: FindSuppliersOptions,
  ): Promise<PaginationResult<SupplierEntity>> {
    const { page, limit, search, status } = options;
    const skip = (page - 1) * limit;

    const qb = this.repo.createQueryBuilder('s');

    // Filtro por status (default ACTIVO viene del handler)
    if (status) {
      qb.andWhere('s.status = :status', { status });
    }

    // Búsqueda general: nombre (ILIKE parcial) O identificación (LIKE prefijo)
    if (search) {
      qb.andWhere(
        '(s.name ILIKE :searchLike OR s.identification LIKE :searchPrefix)',
        {
          searchLike: `%${search}%`,
          searchPrefix: `${search}%`,
        },
      );
    }

    qb.orderBy('s.createdAt', 'DESC').skip(skip).take(limit);

    const [records, total] = await qb.getManyAndCount();

    return {
      records,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<SupplierEntity | null> {
    const supplier = await this.repo.findOne({ where: { id } });
    if (!supplier) return null;

    // Cargar relaciones por separado (no hay OneToMany en la entidad)
    const contactRepo = this.dataSource.getRepository(SupplierContactEntity);
    const tpRepo = this.dataSource.getRepository(
      SupplierThirdPartyAccountEntity,
    );
    const epRepo = this.dataSource.getRepository(SupplierExternalPaymentEntity);
    const retRepo = this.dataSource.getRepository(SupplierRetentionEntity);

    const [contacts, thirdPartyAccounts, externalPayments, retentions] =
      await Promise.all([
        contactRepo.find({ where: { supplierId: id } }),
        tpRepo.find({ where: { supplierId: id } }),
        epRepo.find({ where: { supplierId: id } }),
        retRepo.find({ where: { supplierId: id } }),
      ]);

    // Adjuntar al objeto para que el handler lo mapee al ViewModel
    return Object.assign(supplier, {
      contacts,
      thirdPartyAccounts,
      externalPayments,
      retentions,
    });
  }

  // ── FASE 3 ──
  async update(
    id: string,
    data: DeepPartial<SupplierEntity>,
    auditRecords: DeepPartial<SupplierAuditEntity>[],
    contacts?: DeepPartial<SupplierContactEntity>[],
    thirdPartyAccounts?: DeepPartial<SupplierThirdPartyAccountEntity>[],
    externalPayments?: DeepPartial<SupplierExternalPaymentEntity>[],
    retentions?: DeepPartial<SupplierRetentionEntity>[],
  ): Promise<SupplierEntity> {
    return this.dataSource.transaction(async (manager) => {
      const supplierRepo = manager.getRepository(SupplierEntity);

      // Update main entity
      await supplierRepo.update(id, data);

      // Save audit records
      if (auditRecords.length) {
        const auditRepo = manager.getRepository(SupplierAuditEntity);
        await auditRepo.save(auditRepo.create(auditRecords));
      }

      // Reemplazo completo de contactos
      if (contacts !== undefined) {
        const contactRepo = manager.getRepository(SupplierContactEntity);
        await contactRepo.delete({ supplierId: id });
        if (contacts.length) {
          await contactRepo.save(
            contacts.map((c) => contactRepo.create({ ...c, supplierId: id })),
          );
        }
      }

      // Reemplazo completo de cuentas a terceros
      if (thirdPartyAccounts !== undefined) {
        const tpRepo = manager.getRepository(SupplierThirdPartyAccountEntity);
        await tpRepo.delete({ supplierId: id });
        if (thirdPartyAccounts.length) {
          await tpRepo.save(
            thirdPartyAccounts.map((t) =>
              tpRepo.create({ ...t, supplierId: id }),
            ),
          );
        }
      }

      // Reemplazo completo de pagos al exterior
      if (externalPayments !== undefined) {
        const epRepo = manager.getRepository(SupplierExternalPaymentEntity);
        await epRepo.delete({ supplierId: id });
        if (externalPayments.length) {
          await epRepo.save(
            externalPayments.map((e) =>
              epRepo.create({ ...e, supplierId: id }),
            ),
          );
        }
      }

      // Reemplazo completo de retenciones
      if (retentions !== undefined) {
        const retRepo = manager.getRepository(SupplierRetentionEntity);
        await retRepo.delete({ supplierId: id });
        if (retentions.length) {
          await retRepo.save(
            retentions.map((r) => retRepo.create({ ...r, supplierId: id })),
          );
        }
      }

      return supplierRepo.findOneByOrFail({ id });
    });
  }

  async toggleStatus(
    id: string,
    status: string,
    auditRecord: DeepPartial<SupplierAuditEntity>,
  ): Promise<SupplierEntity> {
    return this.dataSource.transaction(async (manager) => {
      const supplierRepo = manager.getRepository(SupplierEntity);
      const auditRepo = manager.getRepository(SupplierAuditEntity);

      await supplierRepo.update(id, { status });
      await auditRepo.save(auditRepo.create(auditRecord));

      return supplierRepo.findOneByOrFail({ id });
    });
  }

  // ── FASE 3/4 ──
  async saveAuditRecord(
    record: DeepPartial<SupplierAuditEntity>,
  ): Promise<void> {
    const auditRepo = this.dataSource.getRepository(SupplierAuditEntity);
    await auditRepo.save(auditRepo.create(record));
  }

  // [FEAT #006] Consulta paginada de todos los registros de auditoría
  async findAllAudit(
    page: number,
    limit: number,
    search?: string,
  ): Promise<PaginationResult<SupplierAuditEntity>> {
    const skip = (page - 1) * limit;
    const auditRepo = this.dataSource.getRepository(SupplierAuditEntity);

    const qb = auditRepo.createQueryBuilder('audit');

    if (search) {
      qb.andWhere(
        '(audit.fieldChanged ILIKE :search OR audit.previousValue ILIKE :search OR audit.newValue ILIKE :search OR audit.modifiedBy ILIKE :search)',
        { search: `%${search}%` },
      );
    }

    qb.orderBy('audit.modifiedAt', 'DESC').skip(skip).take(limit);

    const [records, total] = await qb.getManyAndCount();

    return {
      records,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  // ── FASE 5: Reinicio de cupos ──

  async hasResetRunForYear(year: number): Promise<boolean> {
    const quotaHistoryRepo = this.dataSource.getRepository(
      SupplierQuotaHistoryEntity,
    );
    const count = await quotaHistoryRepo.count({ where: { year } });
    return count > 0;
  }

  async resetQuotas(
    year: number,
    defaultQuotaAmount: number,
    executedBy: string,
  ): Promise<number> {
    return this.dataSource.transaction(async (manager) => {
      const supplierRepo = manager.getRepository(SupplierEntity);
      const quotaHistoryRepo = manager.getRepository(
        SupplierQuotaHistoryEntity,
      );

      // 1. Obtener todos los proveedores OCASIONALES
      const occasionalSuppliers = await supplierRepo
        .createQueryBuilder('s')
        .where("s.frequency->>'name' = :freq", { freq: 'Ocasional' })
        .getMany();

      if (occasionalSuppliers.length === 0) {
        return 0;
      }

      // 2. Snapshot: guardar estado actual antes del reset
      const snapshots = occasionalSuppliers.map((s) =>
        quotaHistoryRepo.create({
          supplierId: s.id,
          year,
          quotaAssigned: s.quotaAssigned,
          totalBilled: s.totalBilled,
          executedBy,
        }),
      );
      await quotaHistoryRepo.save(snapshots);

      // 3. UPDATE masivo: reset cupo + encerar facturación
      const result = await supplierRepo
        .createQueryBuilder()
        .update(SupplierEntity)
        .set({
          quotaAssigned: defaultQuotaAmount,
          totalBilled: 0,
          quotaBalance: defaultQuotaAmount,
        })
        .where("frequency->>'name' = :freq", { freq: 'Ocasional' })
        .execute();

      return result.affected ?? 0;
    });
  }
}
