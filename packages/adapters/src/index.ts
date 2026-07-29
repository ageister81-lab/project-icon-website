import {
  IconProject,
  IconWorkItem,
  MigrationBlueprint,
} from "@project-icon/canonical-schema";

export interface AdapterCredentials {
  baseUrl: string;
  apiToken: string;
  email?: string;
  authType: "OAUTH2" | "BEARER" | "BASIC";
}

export abstract class BaseAdapter {
  protected credentials: AdapterCredentials;

  constructor(credentials: AdapterCredentials) {
    this.credentials = credentials;
  }

  abstract authenticate(): Promise<boolean>;
  abstract fetchRawSchema(): Promise<Record<string, unknown>>;
  abstract extractProjects(): Promise<IconProject[]>;
  abstract extractWorkItemsBatch(projectId: string, cursor?: string): Promise<{
    items: IconWorkItem[];
    nextCursor?: string;
  }>;
  abstract provisionTargetProject(blueprint: MigrationBlueprint): Promise<{ targetProjectId: string }>;
  abstract writeWorkItemsBatch(projectId: string, items: IconWorkItem[]): Promise<{
    successCount: number;
    failedItemIds: string[];
  }>;
}
