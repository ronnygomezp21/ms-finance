// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]
export class PaginationResult<T> {
  records: T[];
  total: number;
  page: number;
  totalPages: number;

  constructor(params: {
    records: T[];
    total: number;
    page: number;
    limit: number;
  }) {
    this.records = params.records;
    this.total = params.total;
    this.page = params.page;
    this.totalPages = Math.ceil(params.total / params.limit) || 1;
  }
}
