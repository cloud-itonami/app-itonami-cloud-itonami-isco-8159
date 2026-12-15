import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8159 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMachineOperationCrew = defineObject({
  apiName: "MachineOperationCrew",
  displayName: "Machine Operation Crew",
  pluralDisplayName: "Machine Operation Crews",
  description: "A registered crew of textile/fur/leather machine operators assigned to a plant scheduling zone.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    headcount: int(),
    activeSince: ts(),
    safetyCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionTask = defineObject({
  apiName: "ProductionTask",
  displayName: "Production Task",
  pluralDisplayName: "Production Tasks",
  description: "A discrete machine-operation task (spinning, weaving, dyeing, shoemaking, etc.) scheduled on the plant floor.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    hazardLevel: dbl(),
    scheduledStart: ts(),
    completed: bool(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationRecord = defineObject({
  apiName: "SupplyCoordinationRecord",
  displayName: "Supply Coordination Record",
  pluralDisplayName: "Supply Coordination Records",
  description: "A logistics record tracking material flow between production stages and external suppliers.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    materialType: str(),
    quantityUnits: int(),
    dispatchedAt: ts(),
    inTransit: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the tfl-coord-governor to gate actor actions and ensure industrial continuity.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    enforcementLevel: str(),
    lastEvaluated: ts(),
    currentlyActive: bool(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditLedger = defineObject({
  apiName: "SafetyAuditLedger",
  displayName: "Safety Audit Ledger",
  pluralDisplayName: "Safety Audit Ledgers",
  description: "An append-only audit record capturing safety events, near-misses, and compliance checks for machine operations.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventDescription: str(),
    severityScore: dbl(),
    recordedAt: ts(),
    resolved: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "A verified identity record for a governor-gated actor (robot or human operator) in the scheduling system.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorType: str(),
    trustScore: dbl(),
    identityVerifiedAt: ts(),
    governorApproved: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objMachineOperationCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionTask,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkTaskConsumesSupply = defineLink({
  apiName: "taskConsumesSupply",
  one: {
    object: objProductionTask,
    metadata: {
      apiName: "consumedSupplyRecords",
      displayName: "consumedSupplyRecords",
      pluralDisplayName: "consumedSupplyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyCoordinationRecord,
    metadata: {
      apiName: "consumingTasks",
      displayName: "consumingTasks",
      pluralDisplayName: "consumingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkGovernorEnforcesPolicy = defineLink({
  apiName: "governorEnforcesPolicy",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkActorLogsSafetyEvent = defineLink({
  apiName: "actorLogsSafetyEvent",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "loggedEntries",
      displayName: "loggedEntries",
      pluralDisplayName: "loggedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAuditLedger,
    metadata: {
      apiName: "loggingActors",
      displayName: "loggingActors",
      pluralDisplayName: "loggingActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkCrewOperatesUnderPolicy = defineLink({
  apiName: "crewOperatesUnderPolicy",
  one: {
    object: objMachineOperationCrew,
    metadata: {
      apiName: "applicablePolicies",
      displayName: "applicablePolicies",
      pluralDisplayName: "applicablePolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "applicableCrews",
      displayName: "applicableCrews",
      pluralDisplayName: "applicableCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objProductionTask,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assigns a machine operation crew to a production task, validating safety certification and governor policy compliance.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    hazardLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSupplyRecord = defineCreateObjectAction({
  objectType: objSupplyCoordinationRecord,
  apiName: "dispatch-supply-record",
  displayName: "Dispatch Supply Record",
  description: "Marks a supply coordination record as dispatched and initiates logistics tracking.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    materialType: reqStr(),
    quantityUnits: reqInt(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyEvent = defineCreateObjectAction({
  objectType: objSafetyAuditLedger,
  apiName: "record-safety-event",
  displayName: "Record Safety Event",
  description: "Appends a new safety audit ledger entry for a machine operation event.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventDescription: reqStr(),
    severityScore: reqDbl(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "verify-actor-identity",
  displayName: "Verify Actor Identity",
  description: "Re-verifies the identity and trust score of a governor-gated actor.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorType: reqStr(),
    trustScore: reqDbl(),
    identityVerifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activates or deactivates a governor policy rule for enforcement.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    enforcementLevel: reqStr(),
    lastEvaluated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
