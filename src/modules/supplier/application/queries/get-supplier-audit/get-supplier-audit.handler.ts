// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-006-consulta-auditoria-proveedor.md
//  | ticket: #006 | model: antigravity]
import { Inject } from '@nestjs/common';
import { type IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import type { PaginationResult } from '../../../../../shared/helpers/pagination-result.helper';
import {
  type ISupplierRepository,
  SUPPLIER_REPOSITORY,
} from '../../../domain/repositories/supplier.repository.interface';
import { GetSupplierAuditQuery } from './get-supplier-audit.query';
import { SupplierAuditVm } from './supplier-audit.vm';

@QueryHandler(GetSupplierAuditQuery)
export class GetSupplierAuditHandler
  implements IQueryHandler<GetSupplierAuditQuery>
{
  constructor(
    @Inject(SUPPLIER_REPOSITORY)
    private readonly supplierRepo: ISupplierRepository,
  ) {}

  async execute(
    query: GetSupplierAuditQuery,
  ): Promise<PaginationResult<SupplierAuditVm>> {
    const { page, limit, search } = query;

    const result = await this.supplierRepo.findAllAudit(page, limit, search);

    return {
      records: result.records.map(SupplierAuditVm.fromEntity),
      total: result.total,
      page: result.page,
      totalPages: result.totalPages,
    };
  }
}
