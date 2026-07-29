import {
  MigrationBlueprintSchema,
  MigrationBlueprint,
} from "@project-icon/canonical-schema";

export interface SchemaMappingRequest {
  sourcePlatform: string;
  targetPlatform: string;
  sourceProjectId: string;
  targetProjectKey: string;
  targetProjectName: string;
  sourceRawSchema: Record<string, unknown>;
  targetRawSchema: Record<string, unknown>;
}

export async function generateSchemaBlueprint(
  request: SchemaMappingRequest,
): Promise<MigrationBlueprint> {
  const blueprint = {
    id: "00000000-0000-0000-0000-000000000000",
    sourcePlatform: request.sourcePlatform,
    targetPlatform: request.targetPlatform,
    projectMapping: {
      sourceProjectId: request.sourceProjectId,
      targetProjectKey: request.targetProjectKey,
      targetProjectName: request.targetProjectName,
    },
    fieldMappings: [],
    unmappedFields: [],
    aiConfidenceScore: 0.95,
  };

  return MigrationBlueprintSchema.parse(blueprint);
}
