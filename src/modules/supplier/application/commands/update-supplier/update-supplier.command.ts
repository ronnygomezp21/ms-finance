// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-003-modificacion-proveedor.md
//  | ticket: #003 | model: claude-opus-4-6]
import type { UpdateSupplierDto } from './update-supplier.dto';

export class UpdateSupplierCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdateSupplierDto,
    public readonly userId: string,
  ) { }
}
