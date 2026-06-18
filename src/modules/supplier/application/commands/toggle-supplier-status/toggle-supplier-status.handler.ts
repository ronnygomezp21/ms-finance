// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-003-modificacion-proveedor.md
//  | ticket: #003 | model: claude-opus-4-6]
import { Inject, Logger, NotFoundException } from '@nestjs/common';
import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { plainToInstance } from 'class-transformer';
import type { DeepPartial } from 'typeorm';
import { MESSAGES } from '../../../../../shared/constants/messages';
import type { SupplierAuditEntity } from '../../../domain/entities/supplier-audit.entity';
import {
  type ISupplierRepository,
  SUPPLIER_REPOSITORY,
} from '../../../domain/repositories/supplier.repository.interface';
import { SupplierDetailVm } from '../../queries/find-supplier-by-id/supplier-detail.vm';
import { ToggleSupplierStatusCommand } from './toggle-supplier-status.command';

@CommandHandler(ToggleSupplierStatusCommand)
export class ToggleSupplierStatusHandler
  implements ICommandHandler<ToggleSupplierStatusCommand>
{
  private readonly logger = new Logger(ToggleSupplierStatusHandler.name);

  constructor(
    @Inject(SUPPLIER_REPOSITORY)
    private readonly supplierRepo: ISupplierRepository,
  ) {}

  async execute(command: ToggleSupplierStatusCommand) {
    const { id, dto, userId } = command;

    const existingSupplier = await this.supplierRepo.findById(id);
    if (!existingSupplier) {
      throw new NotFoundException(MESSAGES.SUPPLIER_NOT_FOUND);
    }

    if (existingSupplier.status === dto.status) {
      // Idempotente: si el estado ya es el mismo, retornamos sin modificar
      return plainToInstance(SupplierDetailVm, existingSupplier, {
        excludeExtraneousValues: true,
      });
    }

    const auditRecord: DeepPartial<SupplierAuditEntity> = {
      supplierId: id,
      fieldChanged: 'status',
      previousValue: existingSupplier.status,
      newValue: dto.status,
      reason: dto.reason,
      modifiedBy: userId,
    };

    const updatedSupplier = await this.supplierRepo.toggleStatus(
      id,
      dto.status,
      auditRecord,
    );

    this.logger.log(
      `Estado de proveedor ${updatedSupplier.id} actualizado a ${updatedSupplier.status}`,
    );

    return plainToInstance(SupplierDetailVm, updatedSupplier, {
      excludeExtraneousValues: true,
    });
  }
}
