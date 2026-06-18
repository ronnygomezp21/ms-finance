// [AI-GENERATED | skill: ms-new-skill | ticket: N/A | model: claude-opus-4-6]

/**
 * Estructura jsonb para campos de catálogo.
 * Se almacena como jsonb en PostgreSQL — TypeORM serializa/deserializa automáticamente.
 * El frontend envía {id, name} desde el selector y el MS lo persiste tal cual.
 */
export interface CatalogValue {
  id: number;
  name: string;
}
