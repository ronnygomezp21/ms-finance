// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-001-alta-proveedor.md
//  | ticket: #001 | model: claude-opus-4-6]
import type { CreateSupplierDto } from './create-supplier.dto';

export class CreateSupplierCommand {
  constructor(
    public readonly dto: CreateSupplierDto,
    public readonly userId: string,
  ) { }
}
