// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-002-consulta-proveedores.md
//  | ticket: #002 | model: claude-opus-4-6]

export class FindAllSuppliersQuery {
  constructor(
    public readonly page: number,
    public readonly limit: number,
    public readonly search?: string,
    public readonly status?: string,
  ) {}
}
