import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  displayName: z.string(),
  avatarUrl: z.string().url().optional(),
});
export type IconUser = z.infer<typeof UserSchema>;

export const CustomFieldValueSchema = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  z.array(z.string()),
  z.record(z.string(), z.unknown()),
]);

export const WorkItemCategorySchema = z.enum(["EPIC", "STORY", "TASK", "SUBTASK", "BUG"]);
export const StatusCategorySchema = z.enum(["TODO", "IN_PROGRESS", "DONE"]);

export const WorkItemSchema = z.object({
  id: z.string(),
  sourcePlatform: z.enum(["JIRA_CLOUD", "JIRA_DC", "AZURE_DEVOPS", "TRELLO", "GENERIC_API"]),
  type: WorkItemCategorySchema,
  key: z.string(),
  title: z.string(),
  descriptionMarkdown: z.string().default(""),
  status: z.object({
    name: z.string(),
    category: StatusCategorySchema,
  }),
  priority: z.enum(["LOWEST", "LOW", "MEDIUM", "HIGH", "HIGHEST"]).default("MEDIUM"),
  assignee: UserSchema.nullable().optional(),
  reporter: UserSchema.nullable().optional(),
  parentId: z.string().optional(),
  customFields: z.record(z.string(), CustomFieldValueSchema).default({}),
  labels: z.array(z.string()).default([]),
  created: z.string().datetime(),
  updated: z.string().datetime(),
});
export type IconWorkItem = z.infer<typeof WorkItemSchema>;

export const ProjectSchema = z.object({
  id: z.string(),
  key: z.string(),
  name: z.string(),
  description: z.string().optional(),
  itemCount: z.number().default(0),
});
export type IconProject = z.infer<typeof ProjectSchema>;

export const FieldMappingSchema = z.object({
  sourceFieldKey: z.string(),
  targetFieldKey: z.string(),
  transformationRule: z.enum(["DIRECT_COPY", "MARKDOWN_CONVERT", "MAP_ENUM", "AI_SUMMARIZE"]),
  enumMap: z.record(z.string(), z.string()).optional(),
});

export const MigrationBlueprintSchema = z.object({
  id: z.string().uuid(),
  sourcePlatform: z.string(),
  targetPlatform: z.string(),
  projectMapping: z.object({
    sourceProjectId: z.string(),
    targetProjectKey: z.string(),
    targetProjectName: z.string(),
  }),
  fieldMappings: z.array(FieldMappingSchema),
  unmappedFields: z.array(z.string()),
  aiConfidenceScore: z.number().min(0).max(1),
});
export type MigrationBlueprint = z.infer<typeof MigrationBlueprintSchema>;
