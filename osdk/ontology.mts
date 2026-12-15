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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9213 under ADR-2608130100 and ADR-0093.",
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

export const objFarmCrewTask = defineObject({
  apiName: "FarmCrewTask",
  displayName: "Farm Crew Task",
  pluralDisplayName: "Farm Crew Tasks",
  description: "A scheduled task assigned to a farm crew member covering crop or livestock operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskTitle: str(),
    taskCategory: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    estimatedHours: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFarmCrewMember = defineObject({
  apiName: "FarmCrewMember",
  displayName: "Farm Crew Member",
  pluralDisplayName: "Farm Crew Members",
  description: "An individual worker assigned to the mixed farm, tracked under ISCO-08 9213 occupation standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    iscoCode: str(),
    roleCategory: str(),
    certificationLevel: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainRecord = defineObject({
  apiName: "SupplyChainRecord",
  displayName: "Supply Chain Record",
  pluralDisplayName: "Supply Chain Records",
  description: "A record tracking supply inputs and outputs for the mixed farm's logistics coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyType: str(),
    quantity: dbl(),
    unitOfMeasure: str(),
    lastUpdated: ts(),
    isLowStock: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the MixedFarmGovernor during the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionStage: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit entry recording state transitions in the mixedfarm actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    eventName: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimalWelfareRecord = defineObject({
  apiName: "AnimalWelfareRecord",
  displayName: "Animal Welfare Record",
  pluralDisplayName: "Animal Welfare Records",
  description: "A record tracking animal welfare metrics and compliance for livestock operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    animalGroup: str(),
    welfareScore: dbl(),
    lastInspection: ts(),
    isCompliant: bool(),
    populationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedTasks = defineLink({
  apiName: "assignedTasks",
  one: {
    object: objFarmCrewMember,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmCrewTask,
    metadata: {
      apiName: "assignedMember",
      displayName: "assignedMember",
      pluralDisplayName: "assignedMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedDecisions = defineLink({
  apiName: "governedDecisions",
  one: {
    object: objFarmCrewTask,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governingTask",
      displayName: "governingTask",
      pluralDisplayName: "governingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedEntries = defineLink({
  apiName: "loggedEntries",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "loggedEntries",
      displayName: "loggedEntries",
      pluralDisplayName: "loggedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggingDecision",
      displayName: "loggingDecision",
      pluralDisplayName: "loggingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuppliesTasks = defineLink({
  apiName: "suppliesTasks",
  one: {
    object: objSupplyChainRecord,
    metadata: {
      apiName: "suppliesTasks",
      displayName: "suppliesTasks",
      pluralDisplayName: "suppliesTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFarmCrewTask,
    metadata: {
      apiName: "suppliedRecord",
      displayName: "suppliedRecord",
      pluralDisplayName: "suppliedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitorsWelfare = defineLink({
  apiName: "monitorsWelfare",
  one: {
    object: objFarmCrewMember,
    metadata: {
      apiName: "monitorsWelfare",
      displayName: "monitorsWelfare",
      pluralDisplayName: "monitorsWelfare",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimalWelfareRecord,
    metadata: {
      apiName: "monitoredByMember",
      displayName: "monitoredByMember",
      pluralDisplayName: "monitoredByMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewTask = defineCreateObjectAction({
  objectType: objFarmCrewTask,
  apiName: "assign-crew-task",
  displayName: "Assign Crew Task",
  description: "Assign a farm crew task to a crew member and set its scheduled time window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    taskCategory: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCrewTask = defineCreateObjectAction({
  objectType: objFarmCrewTask,
  apiName: "complete-crew-task",
  displayName: "Complete Crew Task",
  description: "Mark a farm crew task as completed and record actual hours.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    taskCategory: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalate a governor decision for human-in-the-loop approval when hard constraints are triggered.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionStage: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagLowSupply = defineCreateObjectAction({
  objectType: objSupplyChainRecord,
  apiName: "flag-low-supply",
  displayName: "Flag Low Supply",
  description: "Flag a supply chain record as low stock to trigger reorder coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyType: reqStr(),
    quantity: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Seal an audit ledger entry as immutable once the pipeline stage is committed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    eventName: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateWelfareScore = defineCreateObjectAction({
  objectType: objAnimalWelfareRecord,
  apiName: "update-welfare-score",
  displayName: "Update Welfare Score",
  description: "Update the animal welfare score and compliance status after an inspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    animalGroup: reqStr(),
    welfareScore: reqDbl(),
    lastInspection: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
