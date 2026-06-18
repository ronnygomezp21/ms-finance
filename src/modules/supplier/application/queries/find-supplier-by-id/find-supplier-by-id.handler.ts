// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-002-consulta-proveedores.md
//  | ticket: #002 | model: claude-opus-4-6]
import { Inject, NotFoundException } from '@nestjs/common';
import { type IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { plainToInstance } from 'class-transformer';
import { MESSAGES } from '../../../../../shared/constants/messages';
import {
  type ISupplierRepository,
  SUPPLIER_REPOSITORY,
} from '../../../domain/repositories/supplier.repository.interface';
import { FindSupplierByIdQuery } from './find-supplier-by-id.query';
import { SupplierDetailVm } from './supplier-detail.vm';

@QueryHandler(FindSupplierByIdQuery)
export class FindSupplierByIdHandler
  implements IQueryHandler<FindSupplierByIdQuery>
{
  constructor(
    @Inject(SUPPLIER_REPOSITORY)
    private readonly supplierRepo: ISupplierRepository,
  ) {}

  async execute(query: FindSupplierByIdQuery): Promise<SupplierDetailVm> {
    const supplier = await this.supplierRepo.findById(query.id);

    if (!supplier) {
      throw new NotFoundException(MESSAGES.SUPPLIER_NOT_FOUND);
    }

    return plainToInstance(SupplierDetailVm, supplier, {
      excludeExtraneousValues: true,
    });
  }
}
