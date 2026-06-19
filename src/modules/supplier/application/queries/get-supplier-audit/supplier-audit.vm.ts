// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-006-consulta-auditoria-proveedor.md
//  | ticket: #006 | model: antigravity]
import { Exclude, Expose } from 'class-transformer';
import type { SupplierAuditEntity } from '../../../domain/entities/supplier-audit.entity';

@Exclude()
export class SupplierAuditVm {
  @Expose() id!: string;
  @Expose() supplierId!: string;
  @Expose() fieldChanged!: string;
  @Expose() previousValue!: string | null;
  @Expose() newValue!: string | null;
  @Expose() reason!: string;
  @Expose() modifiedBy!: string;
  @Expose() modifiedAt!: Date;

  static fromEntity(entity: SupplierAuditEntity): SupplierAuditVm {
    const vm = new SupplierAuditVm();
    vm.id = entity.id;
    vm.supplierId = entity.supplierId;
    vm.fieldChanged = entity.fieldChanged;
    vm.previousValue = entity.previousValue;
    vm.newValue = entity.newValue;
    vm.reason = entity.reason;
    vm.modifiedBy = entity.modifiedBy;
    vm.modifiedAt = entity.modifiedAt;
    return vm;
  }
}
