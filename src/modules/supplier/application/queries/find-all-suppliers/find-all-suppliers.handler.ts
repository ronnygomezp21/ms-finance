// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-002-consulta-proveedores.md
//  | ticket: #002 | model: claude-opus-4-6]
import { Inject } from '@nestjs/common';
import { type IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { plainToInstance } from 'class-transformer';
import type { PaginationResult } from '../../../../../shared/helpers/pagination-result.helper';
import {
  type ISupplierRepository,
  SUPPLIER_REPOSITORY,
} from '../../../domain/repositories/supplier.repository.interface';
import { FindAllSuppliersQuery } from './find-all-suppliers.query';
import { SupplierListVm } from './supplier-list.vm';

@QueryHandler(FindAllSuppliersQuery)
export class FindAllSuppliersHandler
  implements IQueryHandler<FindAllSuppliersQuery>
{
  constructor(
    @Inject(SUPPLIER_REPOSITORY)
    private readonly supplierRepo: ISupplierRepository,
  ) {}

  async execute(
    query: FindAllSuppliersQuery,
  ): Promise<PaginationResult<SupplierListVm>> {
    const result = await this.supplierRepo.findAll({
      page: query.page,
      limit: query.limit,
      search: query.search,
      status: query.status ?? 'ACTIVO',
    });

    return {
      records: result.records.map((entity) =>
        plainToInstance(SupplierListVm, entity, {
          excludeExtraneousValues: true,
        }),
      ),
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    };
  }
}
