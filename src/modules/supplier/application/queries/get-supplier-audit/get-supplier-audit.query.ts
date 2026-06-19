// [AI-GENERATED | skill: ms-feature-skill | spec: tasks/ms-finance/feat-006-consulta-auditoria-proveedor.md
//  | ticket: #006 | model: antigravity]
export class GetSupplierAuditQuery {
  constructor(
    public readonly page: number,
    public readonly limit: number,
    public readonly search?: string,
  ) { }
}