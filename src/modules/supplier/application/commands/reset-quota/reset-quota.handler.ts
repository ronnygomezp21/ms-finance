// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-008-ms-reinicio-cupos-proveedor.md
//  | ticket: #008 | model: antigravity]
import { ConflictException, Inject } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { CommandHandler, type ICommandHandler } from '@nestjs/cqrs';
import { appConfig } from '../../../../../shared/config/app.config';
import { MESSAGES } from '../../../../../shared/constants/messages';
import {
  type ISupplierRepository,
  SUPPLIER_REPOSITORY,
} from '../../../domain/repositories/supplier.repository.interface';
import { ResetQuotaCommand } from './reset-quota.command';

@CommandHandler(ResetQuotaCommand)
export class ResetQuotaHandler implements ICommandHandler<ResetQuotaCommand> {
  constructor(
    @Inject(SUPPLIER_REPOSITORY)
    private readonly supplierRepo: ISupplierRepository,
    @Inject(appConfig.KEY)
    private readonly config: ConfigType<typeof appConfig>,
  ) {}

  async execute(command: ResetQuotaCommand): Promise<{ affected: number }> {
    const { year, executedBy } = command;

    // Guardia: verificar que el proceso no haya corrido para este año
    const alreadyRun = await this.supplierRepo.hasResetRunForYear(year);
    if (alreadyRun) {
      throw new ConflictException(MESSAGES.QUOTA_RESET_ALREADY_EXECUTED);
    }

    // Ejecutar el reset (snapshot + update) en transacción
    const affected = await this.supplierRepo.resetQuotas(
      year,
      this.config.defaultQuotaAmount,
      executedBy,
    );

    return { affected };
  }
}
