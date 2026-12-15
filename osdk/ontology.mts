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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0311 under ADR-2608130100 and ADR-0093.",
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

export const objVessel = defineObject({
  apiName: "Vessel",
  displayName: "Fishing Vessel",
  pluralDisplayName: "Fishing Vessels",
  description: "A registered commercial fishing vessel within the fleet, tracked for maintenance and safety status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselName: str(),
    registrationNumber: str(),
    homePort: str(),
    grossTonnage: dbl(),
    commissionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatchRecord = defineObject({
  apiName: "CatchRecord",
  displayName: "Catch Record",
  pluralDisplayName: "Catch Records",
  description: "Administrative log entry for a single catch event including species, quantity, and quota tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesCode: str(),
    speciesName: str(),
    quantityKilograms: dbl(),
    quotaRemainingTonnes: dbl(),
    logTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselMaintenanceTask = defineObject({
  apiName: "VesselMaintenanceTask",
  displayName: "Vessel Maintenance Task",
  pluralDisplayName: "Vessel Maintenance Tasks",
  description: "A proposed or scheduled maintenance task for engine, gear, or hull work on a vessel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    category: str(),
    estimatedCostUsd: dbl(),
    scheduledDate: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged vessel-safety or weather concern that escalates to the vessel captain and crew.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    description: str(),
    reportedTimestamp: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement proposal for fuel, gear, or provisions needed by the fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderType: str(),
    totalCostUsd: dbl(),
    requestedDate: ts(),
    isApproved: bool(),
    supplierName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetQuotaAllocation = defineObject({
  apiName: "FleetQuotaAllocation",
  displayName: "Fleet Quota Allocation",
  pluralDisplayName: "Fleet Quota Allocations",
  description: "A quota allocation record tracking remaining catch limits per species for the fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesCode: str(),
    allocatedTonnes: dbl(),
    consumedTonnes: dbl(),
    seasonStart: ts(),
    seasonEnd: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselCatchRecords = defineLink({
  apiName: "vesselCatchRecords",
  one: {
    object: objVessel,
    metadata: {
      apiName: "catchRecords",
      displayName: "catchRecords",
      pluralDisplayName: "catchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatchRecord,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselMaintenanceTasks = defineLink({
  apiName: "vesselMaintenanceTasks",
  one: {
    object: objVessel,
    metadata: {
      apiName: "maintenanceTasks",
      displayName: "maintenanceTasks",
      pluralDisplayName: "maintenanceTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselMaintenanceTask,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselSafetyConcerns = defineLink({
  apiName: "vesselSafetyConcerns",
  one: {
    object: objVessel,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderVessels = defineLink({
  apiName: "supplyOrderVessels",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "vessels",
      displayName: "vessels",
      pluralDisplayName: "vessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVessel,
    metadata: {
      apiName: "supplyOrder",
      displayName: "supplyOrder",
      pluralDisplayName: "supplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatchRecordQuotaAllocations = defineLink({
  apiName: "catchRecordQuotaAllocations",
  one: {
    object: objCatchRecord,
    metadata: {
      apiName: "quotaAllocations",
      displayName: "quotaAllocations",
      pluralDisplayName: "quotaAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetQuotaAllocation,
    metadata: {
      apiName: "catchRecord",
      displayName: "catchRecord",
      pluralDisplayName: "catchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogCatchRecord = defineCreateObjectAction({
  objectType: objCatchRecord,
  apiName: "log-catch-record",
  displayName: "Log Catch Record",
  description: "Create a new catch record entry with species, quantity, and quota-tracking data for administrative purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesCode: reqStr(),
    speciesName: reqStr(),
    quantityKilograms: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeMaintenanceTask = defineCreateObjectAction({
  objectType: objVesselMaintenanceTask,
  apiName: "propose-maintenance-task",
  displayName: "Propose Maintenance Task",
  description: "Submit a proposed engine, gear, or hull maintenance task for a vessel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    category: reqStr(),
    estimatedCostUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a vessel-safety or weather concern that escalates to the captain and crew.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Create a procurement proposal for fuel, gear, or provisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    totalCostUsd: reqDbl(),
    requestedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateQuotaAllocation = defineCreateObjectAction({
  objectType: objFleetQuotaAllocation,
  apiName: "update-quota-allocation",
  displayName: "Update Quota Allocation",
  description: "Adjust the consumed tonnes or season dates on a fleet quota allocation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesCode: reqStr(),
    allocatedTonnes: reqDbl(),
    consumedTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
