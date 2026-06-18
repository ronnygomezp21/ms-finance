// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-003-modificacion-proveedor.md
//  | ticket: #003 | model: claude-opus-4-6]
import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class ToggleSupplierStatusDto {
  @IsString()
  @IsNotEmpty()
  @IsIn(['ACTIVO', 'INACTIVO'])
  status!: string;

  @IsString()
  @IsNotEmpty()
  reason!: string;
}
