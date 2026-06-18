// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-003-modificacion-proveedor.md
//  | ticket: #003 | model: claude-opus-4-6]
import { Type } from 'class-transformer';
import { IsNotEmpty, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import {
  CatalogValueDto,
  CreateSupplierDto,
} from '../create-supplier/create-supplier.dto';

export class UpdateSupplierDto extends CreateSupplierDto {
  @IsString()
  @IsNotEmpty()
  reason!: string;

  @IsString()
  @IsOptional()
  override identification!: string;

  @IsObject()
  @ValidateNested()
  @Type(() => CatalogValueDto)
  @IsOptional()
  override identificationType!: CatalogValueDto;
}
