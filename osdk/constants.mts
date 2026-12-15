export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-031-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marinefishingfleetoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marine Fishing Fleet Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 0311 marine fishing fleet back-office coordination covering catch records, vessel maintenance, safety concerns, and supply ordering." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marine-fishing-fleet-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Vessel": "entityId",
  "CatchRecord": "entityId",
  "VesselMaintenanceTask": "entityId",
  "SafetyConcern": "entityId",
  "SupplyOrder": "entityId",
  "FleetQuotaAllocation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-catch-record": {
    "objectType": "CatchRecord",
    "primaryKey": "entityId"
  },
  "propose-maintenance-task": {
    "objectType": "VesselMaintenanceTask",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "update-quota-allocation": {
    "objectType": "FleetQuotaAllocation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
