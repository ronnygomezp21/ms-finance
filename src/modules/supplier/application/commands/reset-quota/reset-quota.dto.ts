// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-008-ms-reinicio-cupos-proveedor.md
//  | ticket: #008 | model: antigravity]
import { IsInt, Max, Min } from 'class-validator';

export class ResetQuotaDto {
  @IsInt()
  @Min(2000)
  @Max(new Date().getFullYear() - 1)
  year!: number;
}
