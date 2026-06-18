// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-003-modificacion-proveedor.md
//  | ticket: #003 | model: claude-opus-4-6]
import type { ToggleSupplierStatusDto } from './toggle-supplier-status.dto';

export class ToggleSupplierStatusCommand {
  constructor(
    public readonly id: string,
    public readonly dto: ToggleSupplierStatusDto,
    public readonly userId: string,
  ) { }
}
