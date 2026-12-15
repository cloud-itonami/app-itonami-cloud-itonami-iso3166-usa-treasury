export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-treasury" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166usatreasurycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaTrea" as const;
export const ONTOLOGY_DISPLAY_NAME = "USA Treasury Agency Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Department of the Treasury regulatory anchors, CFR citations, and federal tax compliance workflows under ISO 3166 agency-level taxonomy." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-usa-treasury-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryAnchor": "entityId",
  "ComplianceObligations": "entityId",
  "TreasuryAgencyProfile": "entityId",
  "CitationVerification": "entityId",
  "ComplianceWorkflow": "entityId",
  "AbsenceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-citation-anchors": {
    "objectType": "CitationVerification",
    "primaryKey": "entityId"
  },
  "register-compliance-obligation": {
    "objectType": "ComplianceObligations",
    "primaryKey": "entityId"
  },
  "activate-compliance-workflow": {
    "objectType": "ComplianceWorkflow",
    "primaryKey": "entityId"
  },
  "record-regulatory-absence": {
    "objectType": "AbsenceRecord",
    "primaryKey": "entityId"
  },
  "update-agency-profile": {
    "objectType": "TreasuryAgencyProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
