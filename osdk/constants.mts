export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8159" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tflmachineopsscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8159" as const;
export const ONTOLOGY_DISPLAY_NAME = "Textile Fur Leather Machine Operations Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 8159 plant scheduling and supply-coordination of textile, fur and leather products machine-operations crews under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tfl-machine-ops-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MachineOperationCrew": "crewId",
  "ProductionTask": "taskId",
  "SupplyCoordinationRecord": "recordId",
  "GovernorPolicy": "policyId",
  "SafetyAuditLedger": "ledgerEntryId",
  "ActorIdentity": "actorId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "ProductionTask",
    "primaryKey": "taskId"
  },
  "dispatch-supply-record": {
    "objectType": "SupplyCoordinationRecord",
    "primaryKey": "recordId"
  },
  "record-safety-event": {
    "objectType": "SafetyAuditLedger",
    "primaryKey": "ledgerEntryId"
  },
  "verify-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "actorId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
