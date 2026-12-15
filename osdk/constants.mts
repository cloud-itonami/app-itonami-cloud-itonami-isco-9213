export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9213" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-921-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mixedfarmschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9213" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mixed Crop and Livestock Farm Scheduling and Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a mixed crop-and-livestock farm scheduling and supply-coordination practice where a governor-gated actor manages crew/task records under ISCO-08 9213." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mixed-farm-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmCrewTask": "entityId",
  "FarmCrewMember": "entityId",
  "SupplyChainRecord": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "AnimalWelfareRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-task": {
    "objectType": "FarmCrewTask",
    "primaryKey": "entityId"
  },
  "complete-crew-task": {
    "objectType": "FarmCrewTask",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "flag-low-supply": {
    "objectType": "SupplyChainRecord",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-welfare-score": {
    "objectType": "AnimalWelfareRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
