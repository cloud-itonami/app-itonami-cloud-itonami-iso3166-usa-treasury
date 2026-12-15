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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-treasury under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryAnchor = defineObject({
  apiName: "RegulatoryAnchor",
  displayName: "Regulatory Anchor",
  pluralDisplayName: "Regulatory Anchors",
  description: "A verified CFR section heading or quote pinned to the eCFR 2026-08-18 snapshot, serving as the spec-basis for compliance navigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cfrTitle: str(),
    sectionLabel: str(),
    quoteText: str(),
    snapshotDate: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligations = defineObject({
  apiName: "ComplianceObligations",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific federal tax or procurement obligation derived from one or more regulatory anchors, scoped to the Treasury agency domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    description: str(),
    severityLevel: int(),
    reviewFrequency: str(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreasuryAgencyProfile = defineObject({
  apiName: "TreasuryAgencyProfile",
  displayName: "Treasury Agency Profile",
  pluralDisplayName: "Treasury Agency Profiles",
  description: "Metadata record for the Department of the Treasury as an ISO 3166 agency-level entity, including organizational and contact details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    parentCode: str(),
    officialUrl: str(),
    headRole: str(),
    hqAddress: str(),
    hqPhone: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationVerification = defineObject({
  apiName: "CitationVerification",
  displayName: "Citation Verification",
  pluralDisplayName: "Citation Verifications",
  description: "A verification run record that re-fetches and validates regulatory anchors against the live eCFR API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    anchorsChecked: int(),
    anchorsPassed: int(),
    anchorsFailed: int(),
    allPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceWorkflow = defineObject({
  apiName: "ComplianceWorkflow",
  displayName: "Compliance Workflow",
  pluralDisplayName: "Compliance Workflows",
  description: "A BPMN-modeled workflow for navigating a specific Treasury/IRS compliance pathway such as EIN registration or federal tax filing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    workflowType: str(),
    estimatedDurationDays: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAbsenceRecord = defineObject({
  apiName: "AbsenceRecord",
  displayName: "Absence Record",
  pluralDisplayName: "Absence Records",
  description: "A verified documentation of a regulatory gap — a checked absence confirming that a particular CFR section or requirement does NOT exist in the Treasury domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cfrTitle: str(),
    searchedTerm: str(),
    verificationDate: ts(),
    confidenceLevel: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAnchorSupportsObligation = defineLink({
  apiName: "anchorSupportsObligation",
  one: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "supportedObligations",
      displayName: "supportedObligations",
      pluralDisplayName: "supportedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligations,
    metadata: {
      apiName: "supportingAnchor",
      displayName: "supportingAnchor",
      pluralDisplayName: "supportingAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationBelongsToWorkflow = defineLink({
  apiName: "obligationBelongsToWorkflow",
  one: {
    object: objComplianceObligations,
    metadata: {
      apiName: "workflowObligations",
      displayName: "workflowObligations",
      pluralDisplayName: "workflowObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceWorkflow,
    metadata: {
      apiName: "containingWorkflow",
      displayName: "containingWorkflow",
      pluralDisplayName: "containingWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgencyGovernsObligation = defineLink({
  apiName: "agencyGovernsObligation",
  one: {
    object: objTreasuryAgencyProfile,
    metadata: {
      apiName: "governedObligations",
      displayName: "governedObligations",
      pluralDisplayName: "governedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligations,
    metadata: {
      apiName: "governingAgency",
      displayName: "governingAgency",
      pluralDisplayName: "governingAgency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationCoversAnchor = defineLink({
  apiName: "verificationCoversAnchor",
  one: {
    object: objCitationVerification,
    metadata: {
      apiName: "verifiedAnchors",
      displayName: "verifiedAnchors",
      pluralDisplayName: "verifiedAnchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "verifyingRun",
      displayName: "verifyingRun",
      pluralDisplayName: "verifyingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkflowReferencesAbsence = defineLink({
  apiName: "workflowReferencesAbsence",
  one: {
    object: objComplianceWorkflow,
    metadata: {
      apiName: "referencedAbsences",
      displayName: "referencedAbsences",
      pluralDisplayName: "referencedAbsences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAbsenceRecord,
    metadata: {
      apiName: "referencingWorkflow",
      displayName: "referencingWorkflow",
      pluralDisplayName: "referencingWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCitationAnchors = defineCreateObjectAction({
  objectType: objCitationVerification,
  apiName: "verify-citation-anchors",
  displayName: "Verify Citation Anchors",
  description: "Trigger a live re-fetch of all regulatory anchors against the eCFR API and create a new CitationVerification record with pass/fail results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    anchorsChecked: reqInt(),
    anchorsPassed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligations,
  apiName: "register-compliance-obligation",
  displayName: "Register Compliance Obligation",
  description: "Create a new compliance obligation linked to one or more regulatory anchors and assign it to a compliance workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    description: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceWorkflow = defineCreateObjectAction({
  objectType: objComplianceWorkflow,
  apiName: "activate-compliance-workflow",
  displayName: "Activate Compliance Workflow",
  description: "Set the isActive flag to true on a compliance workflow, making it available for operator navigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowName: reqStr(),
    workflowType: reqStr(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordRegulatoryAbsence = defineCreateObjectAction({
  objectType: objAbsenceRecord,
  apiName: "record-regulatory-absence",
  displayName: "Record Regulatory Absence",
  description: "Document a verified absence of a CFR section or requirement, including the searched term and confidence level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cfrTitle: reqStr(),
    searchedTerm: reqStr(),
    verificationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAgencyProfile = defineCreateObjectAction({
  objectType: objTreasuryAgencyProfile,
  apiName: "update-agency-profile",
  displayName: "Update Agency Profile",
  description: "Refresh the Treasury agency profile metadata including official URL, contact details, and head role.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    parentCode: reqStr(),
    officialUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
