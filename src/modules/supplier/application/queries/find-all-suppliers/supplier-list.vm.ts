// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-002-consulta-proveedores.md
//  | ticket: #002 | model: claude-opus-4-6]
import { Exclude, Expose, Type } from 'class-transformer';

class CatalogValueVm {
  @Expose() id!: number;
  @Expose() name!: string;
}

@Exclude()
export class SupplierListVm {
  @Expose() id!: string;
  @Expose() supplierCode!: string;
  @Expose() name!: string;
  @Expose() commercialName!: string | null;
  @Expose() identification!: string;

  @Expose()
  @Type(() => CatalogValueVm)
  identificationType!: CatalogValueVm;

  @Expose()
  @Type(() => CatalogValueVm)
  contributorType!: CatalogValueVm;

  @Expose()
  @Type(() => CatalogValueVm)
  frequency!: CatalogValueVm;

  @Expose() status!: string;

  @Expose()
  @Type(() => CatalogValueVm)
  residency!: CatalogValueVm;

  @Expose()
  @Type(() => CatalogValueVm)
  classification!: CatalogValueVm;

  @Expose() createdAt!: Date;
  @Expose() createdBy!: string;
}
