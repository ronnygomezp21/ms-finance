// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SupplierAuditEntity } from './domain/entities/supplier-audit.entity';
import { SupplierContactEntity } from './domain/entities/supplier-contact.entity';
import { SupplierExternalPaymentEntity } from './domain/entities/supplier-external-payment.entity';
import { SupplierQuotaHistoryEntity } from './domain/entities/supplier-quota-history.entity';
import { SupplierRetentionEntity } from './domain/entities/supplier-retention.entity';
import { SupplierThirdPartyAccountEntity } from './domain/entities/supplier-third-party-account.entity';
import { SupplierEntity } from './domain/entities/supplier.entity';
import { SUPPLIER_REPOSITORY } from './domain/repositories/supplier.repository.interface';
import { SupplierController } from './infrastructure/controllers/supplier.controller';
import { TypeOrmSupplierRepository } from './infrastructure/persistence/repositories/typeorm-supplier.repository';
import { CreateSupplierHandler } from './application/commands/create-supplier/create-supplier.handler';
import { FindAllSuppliersHandler } from './application/queries/find-all-suppliers/find-all-suppliers.handler';
import { FindSupplierByIdHandler } from './application/queries/find-supplier-by-id/find-supplier-by-id.handler';
import { UpdateSupplierHandler } from './application/commands/update-supplier/update-supplier.handler';
import { ToggleSupplierStatusHandler } from './application/commands/toggle-supplier-status/toggle-supplier-status.handler';

// Command handlers — FASE 1 & FASE 3
const CommandHandlers = [
  CreateSupplierHandler,
  UpdateSupplierHandler,
  ToggleSupplierStatusHandler,
];

// Query handlers — FASE 2
const QueryHandlers = [FindAllSuppliersHandler, FindSupplierByIdHandler];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([
      SupplierEntity,
      SupplierContactEntity,
      SupplierThirdPartyAccountEntity,
      SupplierExternalPaymentEntity,
      SupplierRetentionEntity,
      SupplierAuditEntity,
      SupplierQuotaHistoryEntity,
    ]),
  ],
  controllers: [SupplierController],
  providers: [
    ...CommandHandlers,
    ...QueryHandlers,
    {
      provide: SUPPLIER_REPOSITORY,
      useClass: TypeOrmSupplierRepository,
    },
  ],
  exports: [SUPPLIER_REPOSITORY],
})
export class SupplierModule { }
